import { useLogStore } from "../stores/log";

/** Minimal contract gui_log needs from the log store (interface segregation). */
interface LogStore {
    add(message: string): void;
}

let cachedStore: LogStore | null = null;

function getStore(): LogStore | null {
    if (cachedStore) {
        return cachedStore;
    }
    try {
        cachedStore = useLogStore();
    } catch {
        // Pinia may not yet be active during early boot; fall back to null and retry later.
        cachedStore = null;
    }
    return cachedStore;
}

export function gui_log(message: string): void {
    const store = getStore();
    store?.add(message);
}
