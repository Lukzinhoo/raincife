console.log("API funcionando sem chave");

async function carregarClima(){

    const alerta = document.getElementById("alertaClima");

    try{

        const resposta = await fetch(
            "https://api.open-meteo.com/v1/forecast?latitude=-8.05&longitude=-34.88&current=temperature_2m,relative_humidity_2m,rain,weather_code&timezone=America%2FRecife"
        );

        const dados = await resposta.json();

        console.log(dados);

        const temperatura = Math.round(dados.current.temperature_2m);
        const umidade = dados.current.relative_humidity_2m;
        const chuva = dados.current.rain;
        const codigo = dados.current.weather_code;

        let clima = "Clima estável";

        if(chuva > 0){
            clima = "chuva";
        }else if(codigo >= 51 && codigo <= 67){
            clima = "garoa";
        }else if(codigo >= 80 && codigo <= 99){
            clima = "chuva";
        }else if(codigo >= 1 && codigo <= 3){
            clima = "nublado";
        }

        document.getElementById("temperatura").innerHTML =
            temperatura + "°C";

        document.getElementById("descricaoClima").innerHTML =
            clima;

        document.getElementById("umidade").innerHTML =
            "Umidade: " + umidade + "%";

        const cidade = document.getElementById("cidade");

        if(cidade){
            cidade.innerHTML = "Recife - PE";
        }

        const radar = document.getElementById("radar");

        if(radar){
            radar.src =
                "https://embed.windy.com/embed2.html?lat=-8.05&lon=-34.88&detailLat=-8.05&detailLon=-34.88&width=650&height=450&zoom=8&level=surface&overlay=rain&product=ecmwf";
        }

        if(chuva >= 10){

            alerta.innerHTML =
                "⚠ Alto risco de alagamento";

            alerta.style.background =
                "linear-gradient(135deg,#dc2626,#991b1b)";

        }else if(chuva >= 4){

            alerta.innerHTML =
                "⚠ Atenção para possíveis alagamentos";

            alerta.style.background =
                "linear-gradient(135deg,#f97316,#ea580c)";

        }else{

            alerta.innerHTML =
                "✅ Sem risco de alagamento";

            alerta.style.background =
                "linear-gradient(135deg,#22c55e,#15803d)";
        }

    }catch(erro){

        alerta.innerHTML =
            "⚠ Erro ao carregar clima";

        alerta.style.background =
            "linear-gradient(135deg,#f59e0b,#d97706)";

        console.log("ERRO:", erro);
    }
}

carregarClima();