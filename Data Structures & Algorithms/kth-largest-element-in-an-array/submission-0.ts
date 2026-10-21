class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number}
     */
    findKthLargest(nums: number[], k: number): number {
         if (k < 1 || k > nums.length) {
        return 0;
    }
    const used = new Array(nums.length).fill(false);
    let largest = 0;
    for (let count = 0; count < k; count++) {
        let max = -Infinity;
        let maxIndex = -1;
        for (let i = 0; i < nums.length; i++) {
            if (!used[i] && nums[i] > max) {
                max = nums[i];
                maxIndex = i;
            }
        }
        largest = max;
        used[maxIndex] = true;
    }
    return largest;
    }
}
