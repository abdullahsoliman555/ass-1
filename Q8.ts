function getDistinctNumbers(arr: number[]): void {
    const distinct: number[] = [];
    for (const num of arr) {
        if (!distinct.includes(num)) {
            distinct.push(num);
        }
    }
    console.log("The number of distinct numbers is " + distinct.length);
    console.log("The distinct numbers are: " + distinct.join(" "));
}

getDistinctNumbers([1, 3, 2, 2, 1, 6, 4, 5, 2]);