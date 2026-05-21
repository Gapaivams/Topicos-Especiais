const calcularTotalBytes = (...pacotes) => pacotes.reduce((cur, val) => cur+val, 0);

console.log(calcularTotalBytes(1024,2048,512,4096))


const guardarToken = (usuario) => {
    let chaveSecreta = "SISTEMA_XPTO_";
    let contador = 0;
    
    return () => {
        contador++;
        let token = chaveSecreta + usuario + "_" + contador;
        return token;
    }
}

const gerarToken = guardarToken("admin");

console.log(gerarToken());


const calcularDefesa = (multiplicador, name) =>{
    return (forcaBase) => {
        const danoFinal = forcaBase * multiplicador;
        return `Dano aplicado no ${name}: ` + danoFinal;   
    }
}

const defesaTrojan = calcularDefesa(2, "Trojan");
const defesaRansomWare = calcularDefesa(5, "RansomWare");
const defesaWorm = calcularDefesa(1.5, "Worm");

const totalDano = defesaTrojan(10) + defesaRansomWare(10) + defesaWorm(10);
console.log(totalDano);