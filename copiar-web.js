// Copia só os arquivos do site para www/, que é o que vai dentro do app.
const fs = require("fs");
const path = require("path");

const destino = path.join(__dirname, "www");
fs.rmSync(destino, { recursive: true, force: true });
fs.mkdirSync(destino);
for (const nome of ["index.html", "privacidade.html", "style.css", "app.js", "cena.js", "questoes.js", "imagens"]) {
  fs.cpSync(path.join(__dirname, nome), path.join(destino, nome), { recursive: true });
}
console.log("Site copiado para www/");
