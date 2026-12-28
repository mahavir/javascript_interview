Method	Returns	Output size	Purpose
map	New    array	             Same size of array	    Transform each element
filter	   New array	         Same or smaller	        Keep elements that pass a test
reduce	   Any single value	   One result	            Combine all elements into one

let numsMap = [1, 2, 3, 4, 5, 6]; 
let mapResultArray = numberArray1.map(function(nValue){
    return nValue * 2;
});

let nums = [1, 2, 3, 4, 5, 6]; 
let result = nums .filter(n => n % 2 === 0) // [2, 4, 6]
 .map(n => n * 10) // [20, 40, 60] 
.reduce((acc, n) => acc + n, 0); // 120 


let numberArray1 = [3,5,7,8,11,2];

let sumOfArray = numberArray1.reduce(function(acculmate,currentValue,currentIndex,array){
                return previousValue + currentValue;
});

let mapArray = numberArray1.map(function(nValue){
    return nValue * 2;
});

let filterArray = numberArray1.filter(function(nValue){
    //console.log(nValue);
    return nValue > 5;
});

console.log("reducer",sumOfArray);
console.log("map",mapArray);
console.log("filterArray",filterArray);








