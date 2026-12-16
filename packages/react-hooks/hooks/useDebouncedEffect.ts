import { useEffect } from "react";

/**
 * Hook that provides the debouncing functionality with a given callback.
 *
 * @param effect - Effect function to call on debounce
 * @param deps - Effect dependencies
 * @param delay - Debounce delay
 * @public
 */
// biome-ignore lint/complexity/noBannedTypes: Retain the published callback type for existing callers.
export function useDebouncedEffect(effect: Function, deps: unknown[], delay: number) {
    // biome-ignore lint/correctness/useExhaustiveDependencies: The caller supplies the dependencies that restart the timer.
    useEffect(() => {
        const handler = setTimeout(() => effect(), delay);

        return () => clearTimeout(handler);
    }, [...(deps || []), delay]);
}