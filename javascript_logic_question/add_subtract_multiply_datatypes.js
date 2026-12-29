let sum = "1" + 1; ///  11

let sum1 = 1 + parseInt("1"); /// 2

var result = 1 - "1"; // 0

let result1 = "1" - 1; // 0

let mulresult = 2 * "3"; // 6

let mulresult1 = "2" * 3; // 6

var result2 = [1, 3, 5] + 1; //"1,3,51"

var result3 = "1,3,5" + 1; // '1,3,51'

// NUMBER + BOOLEAN
var result = 10 + true; //11

// NUMBER + OBJECT
var result = 15 + { fruit: "apple" }; // "15[object Object]"

// NUMBER + NULL
var result = 8 + null; // 8

// STRING + NULL
var result = "queen" + null; // "queennull"

// Number and undefined
var result = 12 + undefined; // NaN