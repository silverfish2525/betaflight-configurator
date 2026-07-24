/**
 * Gets one or more items from localStorage
 * @param key string or array of strings
 * @param defaultValue value to seed when the key is absent
 * @returns merged object of stored key/value pairs
 */
export function get(key: string | string[], defaultValue: unknown = null): Record<string, any> {
    let result: Record<string, any> = {};
    if (Array.isArray(key)) {
        key.forEach(function (element) {
            try {
                result = { ...result, ...JSON.parse(localStorage.getItem(element) ?? "null") };
            } catch (e) {
                console.error(e);
            }
        });
    } else {
        const keyValue = localStorage.getItem(key);
        if (keyValue) {
            try {
                result = JSON.parse(keyValue);
            } catch (e) {
                console.error(e);
            }
        }
    }

    // if default value is set and key is not found in localStorage, set default value
    if (!Object.keys(result).length && defaultValue !== null) {
        console.log("setting default value for", key, defaultValue);
        result[String(key)] = defaultValue;
    }

    return result;
}

/**
 * Save dictionary of key/value pairs to localStorage
 * @param input object whose keys are strings and values are serializable objects
 */
export function set(input: Record<string, unknown>): void {
    Object.keys(input).forEach(function (element) {
        const tmpObj: Record<string, unknown> = {};
        tmpObj[element] = input[element];
        try {
            localStorage.setItem(element, JSON.stringify(tmpObj));
        } catch (e) {
            console.error(e);
        }
    });
}

/**
 * Remove item from localStorage
 * @param item key to remove from storage
 */
export function remove(item: string): void {
    localStorage.removeItem(item);
}

/**
 * Clear localStorage
 */
export function clear(): void {
    localStorage.clear();
}
