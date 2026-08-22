export default function two_crystal_balls(breaks: boolean[]): number {
    // breaks.length = 36

    const jumpAmount = Math.floor(Math.sqrt(breaks.length)); // 6

    let i = jumpAmount; // i = 6

    for (; i < breaks.length; i += jumpAmount) {
        if (breaks[i]) {
            break; // breaks at 18
        }
    }

    i -= jumpAmount; // 18 - 6 = 12

    for (let j = 0; j <= jumpAmount; ++j, ++i) {
        if (breaks[i]) {
            return i;
        }
    }

    return -1;
}
