# Competições de Futebol

## Resultado Esperado
![Resultado esperado](src/assets/resultado-esperado-1.gif)

## Requisitos de Funcionalidade
O objetivo principal é consumir uma API paginada e renderizar os detalhes das competições em uma lista.

- O componente deve buscar as competições fazendo uma requisição `GET` para a URL `https://jsonmock.hackerrank.com/api/football_competitions?page=<pageNumber>` usando o módulo `HttpClient` do Angular. Onde `<pageNumber>` é a página solicitada.
- A resposta da API contém o campo `total_pages` (total de páginas disponíveis) e o campo `data` (array de competições).
- **Ao inicializar o componente**, uma requisição para a **página 1** deve ser feita automaticamente.
- Capture o `total_pages` da resposta e renderize botões de paginação de `1` até `total_pages`. Exemplo: `<button>1</button>`, `<button>2</button>`, etc.
- Clicar em um botão de página deve buscar os registros correspondentes àquela página e atualizar a lista.
- Cada item da lista de competições deve ser renderizado como um `<li>` com o formato exato:
  `Competition {name} won by {winner} in year {year}`.

## Requisitos de Teste (data-test-id)
Para que os testes passem, use estritamente os atributos abaixo:
- A tag `<section>` que contém os botões de paginação deve ter o atributo `data-test-id="page-number-buttons"`.
- A lista `<ul>` deve ter o atributo `data-test-id="football-competitions"`.

## Exemplo de Retorno da API
```json
{
  "page": 1,
  "per_page": 10,
  "total": 35,
  "total_pages": 4,
  "data": [
    {
      "name": "UEFA Champions League",
      "country": "",
      "year": 2011,
      "winner": "Chelsea",
      "runnerup": "Bayern Munich"
    },
    {
      "name": "UEFA Champions League",
      "country": "",
      "year": 2012,
      "winner": "Bayern Munich",
      "runnerup": "Borussia Dortmund"
    },
    {
      "name": "UEFA Champions League",
      "country": "",
      "year": 2013,
      "winner": "Real Madrid",
      "runnerup": "Atletico Madrid"
    },
    {
      "name": "UEFA Champions League",
      "country": "",
      "year": 2014,
      "winner": "Barcelona",
      "runnerup": "Juventus"
    },
    {
      "name": "UEFA Champions League",
      "country": "",
      "year": 2015,
      "winner": "Real Madrid",
      "runnerup": "Atletico Madrid"
    },
    {
      "name": "English Premier League",
      "country": "England",
      "year": 2011,
      "winner": "Manchester City",
      "runnerup": "Manchester United"
    },
    {
      "name": "English Premier League",
      "country": "England",
      "year": 2012,
      "winner": "Manchester United",
      "runnerup": "Manchester City"
    },
    {
      "name": "English Premier League",
      "country": "England",
      "year": 2013,
      "winner": "Manchester City",
      "runnerup": "Liverpool"
    },
    {
      "name": "English Premier League",
      "country": "England",
      "year": 2014,
      "winner": "Chelsea",
      "runnerup": "Manchester City"
    },
    {
      "name": "English Premier League",
      "country": "England",
      "year": 2015,
      "winner": "Leicester City",
      "runnerup": "Arsenal"
    }
  ]
}
```

## Comandos
- Para rodar a aplicação: 
```bash
npm start
```