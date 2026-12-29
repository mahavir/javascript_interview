function add(){
  let sum=0;
  for((i=0,i < arguments.length; i++){
      sum += arguments[i];
  }
  return sum;
}


function addES6(...args){
  return args.reduce((sum,num)=>sum+num,0);
}

console.log(add(3,5,6,8,9));
  
