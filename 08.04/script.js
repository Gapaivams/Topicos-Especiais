//Declaração de função;

function cumprimentaHelton(nome) {
  console.log(`Ola ${nome}`);
}

cumprimentaHelton("Juliana");

//======================================================================================================================================
//Expressão de função;

const recuperaMarca = function (modelo) {
  if (modelo === "Gol") {
    return "Volkswagen";
  } else if (modelo === "Palio") {
    return "Fiat";
  } else {
    return "Não encontrado";
  }
};
let retorno = recuperaMarca("Gol");

console.log(retorno);

//======================================================================================================================================
//Arrow function;

const superHeroi = () => console.log("Superman");
superHeroi();

const superHeroiUP = (nome) => console.log(`Super ${nome}`);
superHeroiUP("Helton");

const superPoder = () => "Deixar todos carecas";
let retornoSP = superPoder();
console.log("O super poder é: ", retornoSP);

const completa = (nome, poder) =>
  `Super heroi: Super-${nome} com o super poder: ${poder}`;
console.log(completa("Helton", retornoSP));

const simplesSimples = (aluno) => `Bem vindo ${aluno}`;
console.log(simplesSimples("Alex"));

const dobrar = (n) => n * 2;
console.log(dobrar(10));

const sabor = (fruta) => {
  if (fruta === "Abacaxi") {
    return "Azedo";
  } else if (fruta === "Maçã") {
    return "Doce";
  } else {
    return "não encontrado";
  }
};

console.log(sabor("Maçã"));

//=====================================================================================================================================
//REST Parameters

const soma = function (...num) {
  let soma = num.reduce((total, num) => total + num, 0);
  return soma;
};

//Rest com func expressada
const imprimeCarne = function(...carnes){

    //Reduce
    function comoImprimeAsCarnes(acum, act){
        return `${acum} - ${act}`;
    }

    return carnes.reduce(comoImprimeAsCarnes);
}

console.log(imprimeCarne("Fraldinha", "Ancho", "Picanha", "Costela", "Brisket"));


const imprimeBebidas = (...bebidas) => bebidas.reduce((anterior, atual) => anterior + " | " + atual);
console.log(imprimeBebidas("Coca-Cola", "Pepsi", "Coca Zero", "Sprite", "Skol", "Cerveja"))  
