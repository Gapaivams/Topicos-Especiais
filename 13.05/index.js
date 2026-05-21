//Exemplo de import
const fs = require("fs");

//Exemplo de codigo Node.js
const nome = "Helton Azevedo";

console.log("Seja bem vindo: " + nome);

// fs.writeFile("aula07.txt", "Esse arquivo foi gerado usando o node.js2", (err) => {
//     if(err){
//         throw err;
//     } else{
//         console.log("Arquivo criado com sucesso");
//     }
// });

fs.readFile('Aula07-externa.txt', "utf-8", (err, data) => {
    if(err){
        throw err;
    } else{
        console.log(data);
    }
})