/**
 * @param {number[]} arr
 * @param {number} k
 * @return {number}
 */
var findKthPositive = function(arr, k) {
    let miss = 0; 
    let res = 1;
    let i = 0;

    while (miss < k) {
        if (i < arr.length && arr[i] === res) {
            ++i; 
        }
        else {
            ++miss;
            if (miss == k) return res;
        }
        ++res;
    }
};