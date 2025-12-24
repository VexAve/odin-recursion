const merge = (arr1, arr2) => {
    const arr = [];

    let i = 0, j = 0;
    while (i < arr1.length && j < arr2.length) {
        if (arr1[i] < arr2[j]) {
            arr.push(arr1[i]);
            i++;
        } else {
            arr.push(arr2[j]);
            j++;
        }
    }

    while (i < arr1.length) {
        arr.push(arr1[i]);
        i++;
    }

    while (j < arr2.length) {
        arr.push(arr2[j]);
        j++;
    }

    return arr;
};

const mergeSort = arr => {
    if (arr.length <= 1) {
        return arr;
    } else {
        const mid = Math.floor(arr.length / 2);
        return merge(mergeSort(arr.slice(0, mid)), mergeSort(arr.slice(mid, arr.length)));
    }
};

console.log(mergeSort([3, 2, 1, 13, 8, 5, 0, 1]));
console.log(mergeSort([105, 79, 100, 110]));