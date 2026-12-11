function reverseArray(arr: number[]): void {
    let result = "";
    for (let i = arr.length - 1; i >= 0; i--) {
        result += arr[i] + " ";
    }
    console.log(result.trim());
}

reverseArray([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);