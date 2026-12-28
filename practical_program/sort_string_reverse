/* reverse */
let nameVar = "mahavir";
let nameArr = nameVar.split("");
let revNameArr = [];
for(i=0; nameArr.length > i; i++){
    revNameArr[i] = nameArr[nameArr.length - (i+1)];
}
let revNameString = revNameArr.join("");
console.log(nameArr.length,revNameString);

/* sort String by charCodeAt and fromCharCode */
function convertStringNumbarArray(myStr){
   let myStrArray = myStr.split("");
   let myStrArrayNumber = [];
   for(let i=0; i < myStrArray.length; i++){
    myStrArrayNumber[i] = myStrArray[i].charCodeAt();

   }
   return myStrArrayNumber;
}
function sortNumberArray(myArray){
    for(let i=0; i < myArray.length;i++){

        for(let j=i+1; j < myArray.length; j++){
            if(myArray[i] > myArray[j]){
                swap = myArray[i];
                myArray[i] = myArray[j];
                myArray[j] = swap;
            }
        } 
    }
    return myArray;
}

function numberArrayToString(myStrArray){    
    let myStrArrayNumber = [];
    for(let i=0; i < myStrArray.length; i++){
     myStrArrayNumber[i] = String.fromCharCode(myStrArray[i]);
 
    }
    return myStrArrayNumber;
 }

let strConNumArr =  convertStringNumbarArray(nameVar);
let strSortNumArr = sortNumberArray(strConNumArr);
let strByNumArr =  numberArrayToString(strSortNumArr);

console.log(strByNumArr.join(""));


