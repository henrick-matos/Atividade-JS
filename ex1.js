function filmes(){
    //pegando o input e o valor que esta escrito
    const input = document.querySelector('input')
    
    //criando elemento da lista
    const nomeFilme = document.createElement('p')
    nomeFilme.innerText = input.value
    input.value = ""
    //incorporando o 'p' (nomeFilme) no body
    document.body.appendChild(nomeFilme)

}