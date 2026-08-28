//Função que é chamada quando o botão de login é clicado
function fazerLogin() {
    var nome = document.getElementById('nome').value
    var senha = document.getElementById('senha').value

    fetch('http://localhost:3000/pessoas').then(resposta => resposta.json())
    .then(data => {
        var pessoa = data.find(pessoas => pessoas.nome === nome && pessoas.senha === senha)
        if(pessoa) {
            window.location.href = "./bemVindo.html"
        } else {
            alert("Usuário/Senha incorretos!Tente novamente!")
        }
    })
}