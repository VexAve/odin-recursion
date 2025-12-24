const fibs = num => {
    const ans = [];
    for (let i = 0; i < num; i++) {
        if (i < 2) {
            ans.push(i);
        } else {
            ans.push(ans[i-1] + ans[i-2]);
        }
    }
    return ans;
};

const fibsRec = num => {
    const ans = [0, 1];
    const solve = i => {
        if (ans.length <= i) {
            ans.push(solve(i - 1) + solve(i - 2));
        }
        return ans[i];
    }

    solve(num - 1);
    ans.length = num;
    return ans;
};

console.log("Iterative solution:");
console.log(fibs(8));
console.log("Recursive solution:");
console.log(fibsRec(8));