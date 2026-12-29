
100%
/* palindrome */

function isPlaindrome(myStrArray){
  
  mystringArrayFullLenght = myStrArray.length;
  mystringArrayLenght = mystringArrayFullLenght / 2;
  
  let firstHalfArray = [];
  let secondHalfArray = [];
  
  for(i=0; i < mystringArrayLenght; i++){
    firstHalfArray[i] = myStrArray[i];
  }
  
  for(j=0; j < mystringArrayLenght; j++){
    secondHalfArray[j] = myStrArray[mystringArrayFullLenght - (j+1)];
  }
  //console.log(firstHalfArray);
  //console.log(secondHalfArray);
  if(firstHalfArray.join("") == secondHalfArray.join("")){
    return  true;
  }else{
    return false;
  }
  
}  

let myString = "141343121";

let myStringArray = myString.split("");

let bigestPlaindrom = "";

if(isPlaindrome(myStringArray)){
  console.log("biggest plaindrome", myStringArray.join());
}else{
  let stringFromStart = [...myStringArray];
  let stringFromEnd = [...myStringArray];
  let stringFromMid = [...myStringArray];
  
  for(let i = 0; i < myStringArray.length; i++ )
 {
    stringFromStart.shift();
    stringFromEnd.pop();
    stringFromMid.shift();
    stringFromMid.pop();
    
    
    //console.log(stringFromEnd);
   
    if(isPlaindrome(stringFromStart)){
        bigestPlaindrom = stringFromStart.join();
       console.log(bigestPlaindrom)
        break;
    }
    
    if(isPlaindrome(stringFromEnd)){
       bigestPlaindrom = stringFromEnd.join();
      // console.log(bigestPlaindrom);
      break;
    }
    
    if(isPlaindrome(stringFromMid)){
       bigestPlaindrom = stringFromMid.join();
       console.log(bigestPlaindrom);
      break;
    }
    
    stringFromStart = [...stringFromMid]
    stringFromEnd = [...stringFromMid]
    myStringArray = [...stringFromMid]
    
  }
   
}
