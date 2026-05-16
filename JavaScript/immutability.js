//let tasks = ["Belajar JavaScript", "Belajar ES6"];

// cara mutable
//let newTasks = [...tasks, "Belajar React"];

//console.log("Original:", tasks);
//console.log("Imutable:", newTasks);

let state ={
    count: 0,
};

function increment() {
    state = {
        ...state,
        count: state.count + 1,
    };
    console.log(state);
}

increment(); 
increment(); 
increment(); 