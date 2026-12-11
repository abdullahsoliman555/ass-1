function assignGrades(scores: number[]): void {
    let best = scores[0];
    for (const s of scores) {
        if (s > best) best = s;
    }

    for (let i = 0; i < scores.length; i++) {
        const s = scores[i];
        let grade: string;
        if (s >= best - 10) grade = "A";
        else if (s >= best - 20) grade = "B";
        else if (s >= best - 30) grade = "C";
        else if (s >= best - 40) grade = "D";
        else grade = "F";

        console.log(`Student ${i + 1} score is ${s} and grade is ${grade}`);
    }
}

assignGrades([40, 55, 70, 58]);