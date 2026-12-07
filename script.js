//Vid #1

// console.log("line one");
// console.log("line two");
// console.log("line three");

//can only run one at a time (has to runline one before line two) syncrhonous
/*
console.log(1);
console.log(2);

setTimeout(() => {
    console.log('callback function fired');
}, 2000);
*/
/* will start when the file runs, wait two seconds, and then finish
by firing the callback function
// 

// console.log(3);
// console.log(4);
//done

//Vid #2
/*
XMLHttpRequest() is used to get data from another server.
Make requests to api endpoints
Ex: Spotify
*/
/*
const request = new XMLHttpRequest();  //request sent to browser to get data

request.addEventListener('readystatechange', () => {
    // console.log(request, request.readyState); 
    if(request.readyState === 4) {
        console.log(request.responseText);
    }
});
*/
//request.open('GET', 'https://jsonplaceholder.typicode.com/todos/');
//takes two arguments. 1st is a string (' ') -> request we want to make 
//2nd is endpoint where we want to get data from ('url')

//request.send(); //sends the request to the server
//END




//Vid #3
/*
const request = new XMLHttpRequest();  //request sent to browser to get data

request.addEventListener('readystatechange', () => {
    // console.log(request, request.readyState); 
    if(request.readyState === 4 && request.status === 200) { //if request is successful, status code will be 200
        console.log(request.responseText);
    } else if(request.readyState === 4) {
        console.log('could not fetch the data');
    }
});

request.open('GET', 'https://jsonplaceholder.typicode.com/todoss/'); //if endpoint is wrong, request will come back as error code; no access to response
request.send();
*/
//status codes(100s, 200s, 300s, 400s, 500s)
//END


//Vid #4

// const getTodos = (callback) => {
//     const request = new XMLHttpRequest();  

// request.addEventListener('readystatechange', () => {
//     if(request.readyState === 4 && request.status === 200) { 
//         callback(undefined, request.responseText); //first argument is error, second is data
//     } else if(request.readyState === 4) {
//         callback('could not fetch data', undefined);
//     }
// });

// request.open('GET', 'https://jsonplaceholder.typicode.com/todos/');
// request.send();
// };

// console.log(1);
// console.log(2);

// getTodos((err, data) => {
//     console.log('callback fired');
//     if(err) {
//         console.log(err);
//     } else {
//         console.log(data);
//     }
// });

//start process and then finish later (at the end/bottom of console)


// console.log(3);
// console.log(4);


//END


//Vid #5
//looks like strings

const getTodos = (callback) => {
    const request = new XMLHttpRequest();  

request.addEventListener('readystatechange', () => {
    if(request.readyState === 4 && request.status === 200) { 
        const data = JSON.parse(request.responseText); //takes in adjacent string and then converts it into javascript objects that can be easily used
        //data turns into an array of objects
        callback(undefined, data); 
        callback('could not fetch data', undefined);
    }
});

request.open('GET', 'todos.json');
request.send();
};

console.log(1);
console.log(2);

getTodos((err, data) => {
    console.log('callback fired');
    if(err) {
        console.log(err);
    } else {
        console.log(data);  //array of javascript objects
    }
});

//all keys have to go in double quotes in JSON files