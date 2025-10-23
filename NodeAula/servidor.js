// Importando o framework
const express = require('express');
// Permite ler e escrever em arquivos
const fs = require('fs');
// Cria caminho para arquivos independente do OS
const path = require('path');
// Importando calculo
const calculo = require('./calculo');
// Importando app 
const app = require('./app');
// Cria uma aplicação express
const aplicacao = express();

// Executa a função sempre que alguém rodar o localhost
aplicacao.get('/', (req, res) => {
    const soma = calculo.soma;
    const divisao = calculo.divisao;
    
    // Vai botar os valores reais do cálculo
    const html = app
        .replace("{{somar}}", soma)
        .replace("{{dividir}}", divisao);

    // Cria o caminho para o arquivo
    const filePath = path.join(__dirname, 'index.html');
    // Cria o arquivo html com o caminho do filepath
    fs.writeFileSync(filePath, html);

    res.sendFile(filePath);
});

aplicacao.listen(3000, () => {
    console.log('Rodando no http://localhost:3000/');
});
