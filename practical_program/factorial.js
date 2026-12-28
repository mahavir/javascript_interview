function  factorial(n){
    if(n == 1){
        return 1; 
    }
    else{

        return n + factorial(n-1);
    }
}

/* sum or  multification of n number */
let fact = factorial(100);
console.log(fact);
