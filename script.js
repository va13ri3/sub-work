//Vid #1

// console.log("line one");
// console.log("line two");
// console.log("line three");

//can only run one at a time (has to runline one before line two)

console.log(1);
console.log(2);

setTimeout(() => {
    console.log('callback function fired');
}, 2000);
/* will start when the file runs, wait two seconds, and then finish
by firing the callback function
*/

console.log(3);
console.log(4);
//done
