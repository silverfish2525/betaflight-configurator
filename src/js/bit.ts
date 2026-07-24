export function bit_check(num: number, bit: number): boolean {
    return (num >> bit) % 2 != 0;
}

export function bit_set(num: number, bit: number): number {
    return num | (1 << bit);
}

export function bit_clear(num: number, bit: number): number {
    return num & ~(1 << bit);
}
