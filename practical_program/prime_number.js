function checkNumberIsPrime(myNumber){
isPrime = true;

    if(myNumber == 0 || myNumber == 1){
        isPrime = false;
    }   
    else{
            for(let i=2; i < myNumber; i++){
                if(myNumber % i == 0){
                    isPrime = false;
                  
                }
            }
    }   

    return isPrime;

}

let nNumber = 4;
let isNumberPrime = checkNumberIsPrime(nNumber);
if(isNumberPrime){
    console.log(nNumber," IS PRIME");
}else{
    console.log(nNumber," IS NOT PRIME");
}

let numberArray1 = [1,5,9,4,2,6,77,11,33,44];
let primeNumberArray = [];
let j = 0;
for(let i=0; i < numberArray1.length; i++){
    //console.log(numberArray1.length);
    if(checkNumberIsPrime(numberArray1[i])){
       // console.log(numberArray1[i]);
        primeNumberArray[j] = numberArray1[i];
        j++;
    }
}
console.log(primeNumberArray);
