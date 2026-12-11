function countGeneral(arr: number[]): void {
    const counted: number[] = [];
    for (const num of arr) {
        if (counted.includes(num)) continue;
        let count = 0;
        for (const other of arr) {
            if (other === num) count++;
        }
        console.log(`${num}-->${count}`);
        counted.push(num);
    }
}

countGeneral([1, 2, 3, 1, 3, 6]);