const lista = document.getElementById("lista");
const buttonAdd = document.getElementById("addItem");
let num = 0;

buttonAdd.addEventListener("click", () => {
  console.log("clicou");

  const newHTML = document.createElement("li");

  newHTML.innerText = `
        Novo item ${num};
    `;

  lista.appendChild(newHTML);

  num++;
});
