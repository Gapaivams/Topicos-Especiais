// let jsonString = "Eu sou um JSON!";
// let jsonString2 = '[{"id":"1","name":"Helton"}]';

// try{

//     let user = JSON.parse(jsonString);

//     console.log(`usuario: ${user[0].id} ${user[0].name}`);
//     console.log(`Chegou ate aqui`);
    
    
// } catch(err){
//     console.error(`Erro: ${err}`);
// } finally{
//     console.log("Finalizado")
// }


// try{

   
//     console.log(`Conectando ao banco de dados...`);
//     // throw new Error("Tabela não encontrada");
//     console.log(`query feita no banco!!`);

    
// } catch(err){
//     console.error(`Falha ao conectar no banco: ${err}`);
// } finally{
//     console.log("Desconectando do banco...");
// }





// function verificarMaiorDeIdade(idade){
//     if(!idade){
//         throw new Error("Campo idade é obrigatorio");
//     }
//     if(idade < 0){
//         throw new Error("Não é permitido idade menor que 0");
//     }
//     if(idade >= 18){
//         return "É maior de idade";
//     } else 
//         return "É menor de idade";
// }

// try{

//     console.log(`19: ${verificarMaiorDeIdade(19)}`);
//     console.log(`15: ${verificarMaiorDeIdade(15)}`);
//     console.log(`-20: ${verificarMaiorDeIdade(-20)}`);
//     console.log(`Nenhum: ${verificarMaiorDeIdade()}`);
// } catch(err){
//     console.error(`Erro ao verificar idade: ${err}`);
// }



//funçao declarada:
function corDaFruta(frutaRecebida){
    switch(frutaRecebida.toLowerCase()){
        case 'laranja':{
            console.log("laranja");
            break;
        }
        case 'banana':{
            console.log("amarelo");
            break;
        }
        case 'maca':{
            console.log("vermelha");
            break;
        }
        case 'pera':{
            console.log("verde");
            break;
        }
        default :{
            console.log("fruta nao suportada");
            break;
        }
    }
}

corDaFruta("Banana");

isPar(6);

//função expressa
const isPar = function(num){
    if(num % 2 == 0){
        console.log("É par");
    } else{
        console.log("É impar");
    }
}

isPar(3);
