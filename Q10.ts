function selectionSort(arr: number[]): number[] {
    const a = [...arr];
    for (let i = 0; i < a.length - 1; i++) {
        let minIndex = i;
        for (let j = i + 1; j < a.length; j++) {
            if (a[j] < a[minIndex]) minIndex = j;
        }
        if (minIndex !== i) {
            const temp = a[i];
            a[i] = a[minIndex];
            a[minIndex] = temp;
        }
    }
    return a;
}

console.log(selectionSort([1, 0, 3, 6, 2, 5]));