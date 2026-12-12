const fs = require('fs')
const path = require('path')
const { execSync } = require('child_process')
const semver = require('semver')

const packageJsonPath = path.join(__dirname, '../packages/react-modular-datepicker/package.json')
const packageDir = path.dirname(packageJsonPath)
const packageJsonData = fs.readFileSync(packageJsonPath, 'utf8')
const packageJson = JSON.parse(packageJsonData)

let version = packageJson.version
const semverType = process.env.SEMVER_TYPE
const branchName = process.env.GITHUB_REF_NAME || execSync('git branch --show-current', { encoding: 'utf8' }).trim()
const releaseType = branchName === 'main' ? 'stable' : 'canary'

if (!['patch', 'minor', 'major'].includes(semverType)) {
    console.error('Missing or invalid semver type. Expected "patch", "minor" or "major".')
    process.exit(1)
}

const parseVersionTag = tag => {
    const tagVersion = tag.startsWith('v') ? tag.slice(1) : tag
    const parsedVersion = semver.valid(tagVersion)

    return parsedVersion ? { tag, version: parsedVersion } : null
}

const sortByVersion = tags => tags.sort((a, b) => semver.rcompare(a.version, b.version))
const allTags = execSync('git tag --list', { encoding: 'utf8' })
    .split(/\r?\n/)
    .filter(Boolean)
    .map(parseVersionTag)
    .filter(Boolean)
// Use published stable tags as the version baseline because release branches may not include
// the commit that created the previous release tag.
const latestStableTag = sortByVersion(allTags.filter(({ version: tagVersion }) => semver.prerelease(tagVersion) === null))[0]
// Canary version numbers are shared across branches, so advance past every existing canary tag.
const latestCanaryTag = sortByVersion(allTags.filter(({ version: tagVersion }) => {
    const prerelease = semver.prerelease(tagVersion)
    return prerelease && prerelease.includes('canary')
}))[0]
const branchTags = execSync('git tag --merged HEAD', { encoding: 'utf8' })
    .split(/\r?\n/)
    .filter(Boolean)
    .map(parseVersionTag)
    .filter(Boolean)
const latestBranchCanaryTag = sortByVersion(branchTags.filter(({ version: tagVersion }) => {
    const prerelease = semver.prerelease(tagVersion)
    return prerelease && prerelease.includes('canary')
}))[0]
// Canary notes start at the stable baseline until this branch has a newer canary.
const latestCanaryNotesTag = latestBranchCanaryTag
    && (!latestStableTag || semver.gt(latestBranchCanaryTag.version, latestStableTag.version))
    ? latestBranchCanaryTag
    : latestStableTag
const notesStartTag = releaseType === 'stable'
    ? latestStableTag?.tag
    : latestCanaryNotesTag?.tag
const baseVersions = [latestStableTag?.version]

if (releaseType === 'canary') {
    baseVersions.push(latestCanaryTag?.version)
}

const baseVersion = sortByVersion(baseVersions.filter(Boolean).map(version => ({ version })))[0]?.version
    || semver.valid(packageJson.version)

switch (releaseType) {
    case "canary":
        version = semver.prerelease(baseVersion)
            ? semver.inc(baseVersion, 'prerelease')
            : semver.inc(baseVersion, `pre${semverType}`, 'canary')
        break
    case "stable":
        version = semver.inc(baseVersion, semverType)
        break
}

if (!version) {
    console.error(`Unable to calculate a ${releaseType} version from ${baseVersion}.`)
    process.exit(1)
}

if (process.env.GITHUB_OUTPUT) {
    fs.appendFileSync(process.env.GITHUB_OUTPUT, `version=${version}\n`)
    fs.appendFileSync(process.env.GITHUB_OUTPUT, `releaseType=${releaseType}\n`)
    fs.appendFileSync(process.env.GITHUB_OUTPUT, `notesStartTag=${notesStartTag || ''}\n`)
}

if (process.env.DRY_RUN) {
    console.log(`pnpm version ${version}`)
} else {
    try {
        execSync(`pnpm version ${version}`, { cwd: packageDir, stdio: 'inherit' })
    } catch (error) {
        console.error('Failed to execute version:', error)
        process.exit(1)
    }
}
