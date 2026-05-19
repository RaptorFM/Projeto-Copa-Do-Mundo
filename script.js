let elenco = [];

function assumirCargo() {
    let nome = document.getElementById('nomeTreinador').value;
    if (nome === "") {
        alert("Comandante, identifique-se!");
    } else {
        document.getElementById('exibirTreinador').innerText = "Treinador Oficial: " + nome;
    }
}

function convocar() {
    let input = document.getElementById('nomeJogador');
    let nome = input.value;

    if (nome === "") {
        alert("Erro: Digite um nome!");
        return;
    }

    if (elenco.length >= 26) {
        alert("Elenco lotado!");
        return;
    }

    let jaExiste = false;
    for (let i = 0; i < elenco.length; i++) {
        if (elenco[i] === nome) jaExiste = true;
    }

    if (jaExiste) {
        alert("Jogador já convocado!");
    } else {
        elenco.push(nome);
        input.value = "";
        atualizarTela();
    }
}

function atualizarTela() {
    let lista = document.getElementById('listaElenco');
    let acumulador = "";
    for (let i = 0; i < elenco.length; i++) {
        acumulador += "<li>" + (i + 1) + ". " + elenco[i] + 
            " <button class='btn-remover' onclick='cortarJogador(" + i + ")'>CORTAR</button></li>";
    }
    lista.innerHTML = acumulador;
    document.getElementById('contadorVagas').innerText = "Vagas: " + elenco.length + " / 26";
}

function cortarJogador(posicao) {
    let novoElenco = [];
    for (let i = 0; i < elenco.length; i++) {
        if (i !== posicao) novoElenco.push(elenco[i]);
    }
    elenco = novoElenco;
    atualizarTela();
}

function sortearCapitao() {
    if (elenco.length === 0) return alert("Convoque alguém primeiro!");
    let sorteado = Math.floor(Math.random() * elenco.length);
    document.getElementById('resultadoCapitao').innerText = "O Capitão é: " + elenco[sorteado];
}

function calcularClassificacao() {
    let v = Number(document.getElementById('vitorias').value);
    let e = Number(document.getElementById('empates').value);
    let pts = (v * 3) + e;
    let res = document.getElementById('statusClassificacao');
    if (pts >= 6) {
        res.innerHTML = "<b style='color:#00ff00'>Classificado! Pontos: " + pts + "</b>";
    } else {
        res.innerHTML = "<b style='color:#ff4444'>Eliminado! Pontos: " + pts + "</b>";
    }
}

function areaSecreta() {
    let s = "";
    while (s !== "hexa2026") {
        s = prompt("Senha da Prancheta:");
        if (s === null) return;
    }
    document.getElementById('painelTatico').style.display = "block";
    alert("Táticas Liberadas!");
}

function relatorioGols() {
    let total = 0;
    for (let i = 1; i <= 3; i++) {
        total += Number(prompt("Gols no jogo " + i + ":"));
    }
    alert("Total: " + total + " | Média: " + (total / 3).toFixed(2));
}