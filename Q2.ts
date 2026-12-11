function getSecondSmallest(arr: number[]): number {
    let smallest = Infinity;
    let second = Infinity;
    for (const num of arr) {
        if (num < smallest) {
            second = smallest;
            smallest = num;
        } else if (num < second && num !== smallest) {
            second = num;
        }
    }
    return second;
}