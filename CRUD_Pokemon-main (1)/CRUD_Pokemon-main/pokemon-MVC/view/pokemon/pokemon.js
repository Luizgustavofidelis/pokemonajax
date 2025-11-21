function carregarGeracao(idGeracao) {
    //alert("mostrar geracao" + idGeracao);
    //TODO - Implementar chamada AJAX



    //criar a linha da tabela
    const tabela = document.querySelector('#tbGeracao');
    
    //Remover a linha com os dados da geração (caso exista)
    const linhaGeracao = tabela.querySelector("#trGeracao");
    if(linhaGeracao)
        linhaGeracao.remove();
    
    //Cria a nova linha com os dados da geração
    const linha = tabela.insertRow();
    linha.id = "trGeracao";
    const colunaId = linha.insertCell();
    colunaId.innerHTML = idGeracao; 
      

}