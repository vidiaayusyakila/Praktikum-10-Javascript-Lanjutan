const app = document.getElementById("app");

app.innerHTML = `
 <button id="btnKlik">Klik Saya</button>
`;

const button = document.getElementById("btnKlik");

button.addEventListener("click", function () {
 alert("Tombol berhasil diklik");
});