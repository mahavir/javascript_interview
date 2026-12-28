//Print a Fibonacci series using recursion? - 0, 1, 1, 2, 3, 5, 8, 13, 21, 34, 55, 89, 144,

function fibonancciSeries(num){
    if(num < 2){
        return num;
    }
    else {
        return fibonancciSeries(num-1) + fibonancciSeries(num - 2);
    } 
}
let numofSeries = 11;
for(i=0; i < numofSeries; i++){
    console.log(fibonancciSeries(i));
}

