export namespace Utils {
  export function isNumeric(value: string): boolean {
    return /^\d+$/.test(value);
  }

  export function isYear(value: string): boolean {
    // Simple 4-digit year between 1000 and 2999
    return /^(1\d{3}|2\d{3})$/.test(value);
  }
}
