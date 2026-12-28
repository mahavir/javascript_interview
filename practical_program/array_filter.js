const  data = [1,null, undefined, false, '', 7, 2, 8, 3, 4, 5, 0, 9];

//the callback function simply returns the element itself. This means that all elements that are not null, undefined, or falsy will be returned.
const compact = data.filter(el => el);   // [1 7 2 8 3 4 5 9]

const filteredArray = compact.filter((el) => el % 2 == 0);

console.log(data);
console.log(compact);
console.log(filteredArray); // [ 2, 8, 4 ]
