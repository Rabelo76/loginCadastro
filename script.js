//Função que envia osdados para o servidor JSON
//POST - CREATE
function enviarDados() {
    //obter os valores do inputs
    var nome = document.getElementById('nome').value
    var senha = document.getElementById('senha').value

    //Enviar os dados para o servidor utilizando FETCH()
    fetch('http://localhost:3000/pessoas', {
        method: 'POST', //Método HTTP utilizando POST
        headers: {
            'Content-Type': 'appllication/json' //Tipo de conteudo enviado (JSON)
        },
        body: JSON.stringify({nome: nome, senha:senha}) //Dados a serem enviados (JSON)
    }).then(resposta => resposta.json()) //Coverter a resposta para JSON
}