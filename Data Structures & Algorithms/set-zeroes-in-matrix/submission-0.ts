class Solution {
    /**
     * @param {number[][]} matrix
     * @return {void}
     */
    setZeroes(matrix: number[][]): void {
        const rows = matrix.length;
        const cols = matrix[0].length;

        const zeroCols = new Set<number>();
        const zeroRows = new Set<number>();

        for(let i = 0; i < rows; i++){
            for(let j = 0; j < cols; j++){
                if(matrix[i][j] === 0){
                    zeroRows.add(i);
                    zeroCols.add(j);
                }
            }
        }
        for(let i = 0; i < rows; i++){
            for(let j = 0; j < cols; j++){
                if(zeroRows.has(i) || zeroCols.has(j)){
                    matrix[i][j] = 0;
                }
            }
        }
    }
}
