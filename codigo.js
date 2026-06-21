let valorPagar = 0;
let datosGuardar = {};

document.getElementById("calcular").addEventListener("click", calcular);

function calcular(){

    const tipo = document.getElementById("tipo").value;
    const placa = document.getElementById("placa").value.toUpperCase();
    const ingreso = new Date(document.getElementById("ingreso").value);
    const salida = new Date(document.getElementById("salida").value);

    if(tipo === "" || placa === ""){
        alert("Complete todos los datos.");
        return;
    }

    if(salida <= ingreso){
        alert("La fecha de salida debe ser mayor.");
        return;
    }

    const horaIngreso = ingreso.getHours();
    const horaSalida = salida.getHours();

    if(horaIngreso < 5 || horaIngreso >= 24){
        alert("El parqueadero abre desde las 5:00 AM.");
        return;
    }

    if(horaSalida < 5 || horaSalida >= 24){
        alert("La salida está fuera del horario.");
        return;
    }

    let minutos =
        (salida.getTime() - ingreso.getTime()) /
        (1000 * 60);

    minutos = Math.ceil(minutos);

    if(tipo === "Automóvil"){
        valorPagar = minutos * 125;
    }
    else{
        valorPagar = minutos * 95;
    }

    if(tipo === "Automóvil"){

        const ultimo = placa[placa.length-1];

        const dia = ingreso.getDay();

        let pico = false;

        if((dia===1 && (ultimo==="1" || ultimo==="2")) ||
           (dia===2 && (ultimo==="3" || ultimo==="4")) ||
           (dia===3 && (ultimo==="5" || ultimo==="6")) ||
           (dia===4 && (ultimo==="7" || ultimo==="8")) ||
           (dia===5 && (ultimo==="9" || ultimo==="0"))){
            pico = true;
        }

        if(pico){
            valorPagar = valorPagar * 0.75;
        }
    }

    valorPagar = Math.ceil(valorPagar/50)*50;

    const horas = (minutos/60).toFixed(2);

    document.getElementById("resultado").innerHTML =
        `
        <h3>Resultado</h3>
        Tipo: ${tipo}<br>
        Placa: ${placa}<br>
        Tiempo: ${horas} horas<br>
        Valor a pagar: $${valorPagar}
        `;

    document.getElementById("pagoDiv").style.display = "block";

    datosGuardar = {
        fecha: new Date().toLocaleDateString(),
        tipoVehiculo: tipo,
        placa: placa,
        tiempoHoras: horas,
        valorPagar: valorPagar
    };
}

document.getElementById("pagar").addEventListener("click", ()=>{

    const dinero =
        Number(document.getElementById("dinero").value);

    if(dinero < valorPagar){
        alert("Dinero insuficiente.");
        return;
    }

    let cambio = dinero - valorPagar;

    let texto = `<h3>Cambio: $${cambio}</h3>`;

    const billetes = [
        100000,
        50000,
        20000,
        10000,
        5000,
        2000,
        1000,
        500,
        200,
        100,
        50
    ];

    for(let b of billetes){

        if(cambio >= b){

            let cantidad =
                Math.floor(cambio / b);

            cambio %= b;

            texto += `${cantidad} x $${b}<br>`;
        }
    }

    document.getElementById("cambio").innerHTML = texto;

    descargarJSON();
});

function descargarJSON(){

    const datos =
        JSON.stringify(datosGuardar, null, 2);

    const blob =
        new Blob([datos],
        {type:"application/json"});

    const enlace =
        document.createElement("a");

    enlace.href =
        URL.createObjectURL(blob);

    enlace.download =
        "parqueadero.json";

    enlace.click();
}