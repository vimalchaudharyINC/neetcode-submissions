class KthLargest {
    /**
     * @param {number} k
     * @param {number[]} nums
     */

    private arr:number[];
    private k:number;
    constructor(k: number, nums: number[]) {

    /**
     * @param {number} val
     * @return {number}
     */
    this.arr = nums;
    this.k = k;
    }
    add(val: number): number {
        this.arr.push(val);
        this.arr.sort((a,b) => a - b);

        return this.arr[this.arr.length - this.k];
    }
}
