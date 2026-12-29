function greet(name, callback) {
    console.log("Hello " + name);
    callback();
}

function sayBye() {
    console.log("Bye");
}

greet("Ravi", sayBye);
// Hello Ravi
// Bye

// another example

function greet(name, callback) {
    console.log("Hello " + name);
    callback();
}

function sayBye() {
    console.log("Bye");
}

greet("Ravi", sayBye);
// Hello Ravi
// Bye
