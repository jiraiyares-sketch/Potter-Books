📚 Catálogo de Livros — Harry Potter

Aplicação Front-End desenvolvida com React como parte da atividade avaliativa da disciplina Frontend Frameworks.

O projeto consiste em um catálogo interativo de livros da saga Harry Potter, utilizando uma API REST pública para consultar os livros e apresentar seus detalhes.

🎯 Objetivo

Desenvolver uma aplicação utilizando React para consumir dados de uma API externa, apresentar uma listagem dinâmica de livros e permitir que o usuário visualize informações detalhadas sobre cada obra selecionada.

✨ Funcionalidades
Consulta de livros através da PotterAPI.
Listagem dinâmica dos livros recebidos da API.
Exibição do título e ano de publicação de cada livro.
Seleção de um livro para visualizar seus detalhes.
Exibição da descrição, número de páginas e capa do livro.
Atualização dos detalhes ao selecionar outro livro.
Indicador de carregamento durante a consulta.
Tratamento de erros durante a comunicação com a API.
Interface responsiva e organizada.
🛠️ Tecnologias utilizadas
React
JavaScript
JSX
CSS
Fetch API
Vite
🌐 API utilizada

O projeto utiliza a PotterAPI, uma API pública que disponibiliza informações sobre os livros de Harry Potter.

Endpoint utilizado:

text
https://potterapi-fedeperin.vercel.app/en/books


Método HTTP: GET

Dados utilizados:

title — Título do livro.
releaseDate — Data de publicação.
description — Descrição da obra.
pages — Número de páginas.
cover — URL da capa do livro.
🚀 Como executar o projeto
Pré-requisitos
Node.js instalado.
npm instalado.
Instalação
Clone o repositório:
bash
git clone URL_DO_REPOSITORIO

Entre na pasta do projeto:
bash
cd potter-books

Instale as dependências:
bash
npm install

Inicie o servidor:
bash
npm run dev

Acesse o endereço disponibilizado pelo Vite no navegador.

Normalmente: http://localhost:5173

📖 Como utilizar
Abra a aplicação.
Clique no botão Buscar Livros.
Aguarde o carregamento das informações.
Visualize a lista de livros disponíveis.
Clique em um livro para consultar seus detalhes.
Selecione outro livro para atualizar as informações exibidas.
📁 Estrutura do projeto
text
potter-books/
├── public/
├── src/
│   ├── components/
│   │   ├── BookList/
│   │   ├── BookItem/
│   │   └── BookDetails/
│   ├── App.jsx
│
Aluno: Maury Tulio Soares de Carvalho Lima