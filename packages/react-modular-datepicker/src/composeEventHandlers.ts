export function composeEventHandlers<E extends { defaultPrevented?: boolean } = React.SyntheticEvent>(
    ...fns: (((event: E, ...args: unknown[]) => void) | undefined)[]
) {
    return (event: E, ...args: unknown[]) =>
        fns.some(fn => {
            if (fn) {
                fn(event, ...args);
            }
            return event && event.defaultPrevented;
        });
}
