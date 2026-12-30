// Gera questoes.js a partir de questoes.json.
// Rode sempre que editar o JSON:  node gerar.js
const fs = require("fs");
const path = require("path");

const dir = __dirname;
const banco = JSON.parse(fs.readFileSync(path.join(dir, "questoes.json"), "utf8"));
fs.writeFileSync(
  path.join(dir, "questoes.js"),
  "const QUESTOES = " + JSON.stringify(banco, null, 2) + ";\n",
  "utf8"
);
console.log("questoes.js gerado com", banco.length, "questões");
