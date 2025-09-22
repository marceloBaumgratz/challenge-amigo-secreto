//O principal objetivo deste desafio é fortalecer suas habilidades em lógica de programação. 
// Aqui você deverá desenvolver a lógica para resolver o problema.

//Capturar o valor do campo de entrada: Utilize document.getElementById ou document.querySelector para obter 
// o texto inserido pelo usuário.
//Validar a entrada: Implemente uma validação para garantir que o campo não esteja vazio.
//Se estiver vazio, exiba um alerta com a mensagem de erro: "Por favor, insira um nome."
//Atualizar o array de amigos: Se o valor for válido, adicione-o ao array que armazena os nomes dos 
// amigos usando o método .push().
//Limpar o campo de entrada: Após adicionar o nome, redefina o campo de texto para uma string vazia.

let amigos = [];

function adicionarAmigo() {
    let input = document.getElementById('amigo');
    let nome = input.value;

    if (nome === '') {
    return alert('Por favor, digite o nome de um amigo.');
    }

    amigos.push(nome);
    input.value = '';
    input.focus();
    console.log(amigos);


    atualizarLista();
}

function atualizarLista() {
    let lista = document.getElementById('listaAmigos');
    lista.innerHTML = '';

        for (let amigo of amigos) {
       lista.innerHTML += `<li>${amigo}</li>`;
    }
}

function sortearAmigo() {
    if (amigos.length === 0) {
    return alert('Não há amigos para serem sorteados, por favor digite um nome.');
    }

    const listaNomes = amigos.join('\n');
    alert('Lista de amigos:\n' + listaNomes);

    let indiceAleatorio = Math.floor(Math.random() * amigos.length);

    let nomeSorteado = amigos[indiceAleatorio];
    alert(`Seu amigo secreto é: ${nomeSorteado}`);
}


function limparLista() {
    let lista = document.getElementById('listaAmigos');
    lista.innerHTML = '';
    amigos = [];
}
