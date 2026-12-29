/* remove dupliate */
let numArray = [1,2,4,3,2,3,1,3,2,5,6,4];
let count = {};
for (let num of numArray) {
    count[num] = (count[num] || 0) + 1;
}
              
function removeDuplicate(numbArray){
     let lengthArr = numbArray.length;
    for(let i=0;i < lengthArr; i++){
        for(let j=i+1;j < lengthArr; j++){
            if(numArray[i] == numbArray[j]){
                for(let k=j; k < lengthArr - 1; k++){
                         numbArray[k] = numbArray[k+1];   
                }
                 lengthArr--;
                j--;
            }
        }
    }
    numbArray.length = lengthArr; // cut off the leftover values
    return numbArray;
    
}
let uniqueArray = removeDuplicate(numArray);
console.log(uniqueArray);
let uniqueArrayWithKeyCount = [];
for(num of uniqueArray){
    console.log(num,"coming",count[num]);
}
