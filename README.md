# simulado_detran_pdr

Simulado da prova teórica de habilitação (CNH), feito em HTML, CSS e JavaScript puro, sem backend.

> Material de estudo independente, sem vínculo com o Detran, o Contran ou qualquer órgão de trânsito.
> As regras podem variar por estado: confirme no site do Detran do seu estado.

## Como usar

Abra o `index.html` no navegador (dois cliques, ou `start index.html` no terminal do Windows).

## O que tem

- Simulado de 30 questões sorteadas, com alternativas embaralhadas e cronômetro de 1h30 (aprovação com 21 acertos)
- Banco com 320 questões, 70 delas com imagem (placas, marcas no pavimento, semáforos, painel)
- Modo estudo, com filtro por categoria e busca
- Login por CPF e senha (as contas ficam só no navegador, com a senha em hash PBKDF2)
- Histórico de resultados por CPF, gráfico de evolução, desempenho por categoria e backup em arquivo

## Estrutura

| Arquivo | Função |
|---|---|
| `index.html`, `style.css` | Páginas e visual |
| `app.js` | Simulado, estudo e resultados |
| `auth.js` | Login e cadastro |
| `cena.js` | Cena de trânsito animada |
| `questoes.json` | **Fonte** do banco de questões |
| `questoes.js` | Gerado a partir do JSON (o navegador não lê o `.json` direto ao abrir o arquivo) |
| `gerar.js` | Gera o `questoes.js` |
| `imagens/` | Imagens das questões (SVG) |

## Editando as questões

Depois de alterar o `questoes.json`, rode:

```
node gerar.js
```

e atualize a página.6

## Limitações

Não existe servidor: contas e resultados ficam no `localStorage` do navegador. Isso serve para separar o histórico
de cada pessoa no mesmo computador, mas **não é segurança de verdade**. Para login confiável e dados entre
dispositivos, seria preciso um backend com banco de dados.

As respostas das questões foram escritas de memória e devem ser conferidas no CTB e no manual do Detran do seu estado.
