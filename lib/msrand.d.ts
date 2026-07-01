/**
 * The maximum integer this library can return. Equivalent of
 * `Math.pow(8, 5) - 1`
 */
export const MAX_INTEGER: 32767;
export default class MSRand {
    /**
     * Create a random number generator (RNG) instance
     * @param {number|string} seed - seed the RNG with this value. Seeds are
     *                               numeric, but strings are hashed down
     *                               to numbers.
     */
    constructor(seed?: number | string);
    seed: number;
    /**
     * Get a pseudorandom number between 0 and `MAX_INTEGER`.
     * @returns {number}
     */
    rand(): number;
    /**
     * Get a pseudorandom number between 0 and the specified `max`.
     * @param max {number} - The maximum number this function can return.
     * @returns {number}
     */
    randMax(max: number): number;
    /**
     * Get a pseudorandom decimal between 0 and 1 inclusive. This function returns
     * the same output format as `Math.random()` so is a pseudorandom replacement.
     * @returns {number}
     */
    randDecimal(): number;
}
