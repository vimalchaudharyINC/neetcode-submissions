class Solution {
    /**
     * @param {number[][]} matrix
     * @return {void}
     */
    setZeroes(matrix) {
     const cols = matrix[0].length;
    const rows = matrix.length;

    const zeroRows = new Set();
    const zeroCols = new Set();

    for(let i = 0; i < rows; i++){
        for(let j = 0; j < cols; j++){
            if(matrix[i][j] === 0){
                zeroRows.add(i);
                zeroCols.add(j);
            }
        }
    }
    for(let i = 0; i < rows; i++){
        for(let j = 0; j < cols;j++){
           if(zeroRows.has(i) || zeroCols.has(j)){
            matrix[i][j] = 0;
           }
        }
    }
    }
}


