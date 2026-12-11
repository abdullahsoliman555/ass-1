function analyzeScores(scores: number[]): void {
    let sum = 0;
    for (const s of scores) sum += s;
    const avg = sum / scores.length;

    let above = 0;
    let below = 0;
    let equal = 0;
    for (const s of scores) {
        if (s > avg) above++;
        else if (s < avg) below++;
        else equal++;
    }

    console.log("Above average: " + above);
    console.log("Below average: " + below);
    console.log("Equal average: " + equal);
}

analyzeScores([8, 5, 1, 3]);