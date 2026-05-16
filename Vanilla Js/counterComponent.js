//export function Counter() {
export function Counter(title) {
    let count = 0;

    function increment() {
        count++;
        render();
    }

    function render() {
        document.getElementById("app").innerHTML = `
            <h2>${title}</h2>
            <p>Count: ${count}</p>
            <button id="btn">Tambah</button>
        `;
        
        document.getElementById("btn").onclick = increment;
    }
    
    render();
} 