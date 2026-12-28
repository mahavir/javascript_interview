
// array sorting

let myArray = [3,6,5,11,8,345,245];

for(let i=0; i < myArray.length;i++){

    for(let j=i+1; j < myArray.length; j++){
        /* if check greteer then  then descendding sort if check  less then then asending sort come */
        if(myArray[i] < myArray[j]){
            swap = myArray[i];
            myArray[i] = myArray[j];
            myArray[j] = swap;
        }
    } 
}
console.log(myArray[4]);
