// const contar = new function(){
//     let contar = 0;


//     setInterval(() => {
//         console.log(contar);
//         contar++;
//     }, 2000);
// }

// console.log("Deve vir primeiro");

// const vetor = [1,2,3,4,5,6]

// const processaVetor = function(vet, operacao){
//     for(let i = 0; i < vet.length; i++){
//         operacao(vet[i]);
//     }
// }


// processaVetor(vetor, console.log);



// const multiplicar = function(multiplicador){
//     return function(value){
//         return value * multiplicador;
//     }
// }

// const dobra = multiplicar(2);
// const triplicar = multiplicar(3);

// console.log(dobra(10));
// console.log(triplicar(10));




// const criarCalculadoraDeDesconto = function(porcentagem){
//     return function(valorDoProduto){
//         const desconto = valorDoProduto * (porcentagem/100);
//         return valorDoProduto - desconto;
//     }
// }


// const descontoFuncionario = criarCalculadoraDeDesconto(30);
// const descontoClienteVip = criarCalculadoraDeDesconto(15);
// const descontoGerente = criarCalculadoraDeDesconto(60);

// let valorTenis = 200

// console.log(descontoFuncionario(valorTenis));
// console.log(descontoClienteVip(valorTenis));
// console.log(descontoGerente(valorTenis));



// const executaApenasUmaVez = function(fn){
//     let jaFoiexecutada = false;

//     return function(){
//         if(!jaFoiexecutada){
//             jaFoiexecutada = true;
//             fn();

//             setTimeout(() => jaFoiexecutada = false, 5000);
//         }else{
//             console.log(`Ação Bloqueada: essa função so pode ser executada uma vez`);
//         }
//     }
// }

// const cobrarCartao = function(){
//     console.log(`R$150,00 debitados do cartao de credito`);
// }

// const executar = executaApenasUmaVez(cobrarCartao);

// const button = document.querySelector(".btn");

// button.addEventListener('click', executar);


// const calcularBonus = function(multiplicador){
//     return (valores) => {
//         let soma = valores.reduce((cur, actual) => cur + actual, 0);

//         plr = soma * multiplicador;

//         console.log(`valor ${plr}`);

//         return plr;
//     }
// }









