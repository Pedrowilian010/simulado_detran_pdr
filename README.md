# simulado_detran_pdr

Simulado da prova teórica de habilitação (CNH), feito em HTML, CSS e JavaScript puro, sem backend.

> Material de estudo independente, sem vínculo com o Detran, o Contran ou qualquer órgão de trânsito.
> As regras podem variar por estado: confirme no site do Detran do seu estado.

## Como usar

Abra o `index.html` no navegador (dois cliques, ou `start index.html` no terminal do Windows).

## O que tem

- Simulado de 30 questões sorteadas, com alternativas embaralhadas e cronômetro de 1 hora (aprovação com 20 acertos)
- Banco com 320 questões, 70 delas com imagem (placas, marcas no pavimento, semáforos, painel)
- Modo estudo, com filtro por categoria e busca
- Sem login e sem servidor: o histórico fica no `localStorage` do aparelho
- Histórico de resultados, gráfico de evolução, desempenho por categoria e backup em arquivo

## Estrutura

| Arquivo | Função |
|---|---|
| `index.html`, `style.css` | Páginas e visual |
| `app.js` | Simulado, estudo e resultados |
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

e atualize a página.

## Limitações

Não existe servidor: os resultados ficam no `localStorage` do aparelho e somem se o usuário limpar os dados do
navegador ou do app. Por isso há exportação e importação de backup na aba Resultados. Nada é enviado para a internet
e nenhum dado pessoal é coletado.

As respostas das questões foram escritas de memória e devem ser conferidas no CTB e no manual do Detran do seu estado.

## App Android (Play Store)

O app é o próprio site empacotado com [Capacitor](https://capacitorjs.com). Funciona offline.

Precisa de Node 24+ e Android Studio 2026.1.4 ou mais novo.

```
npm install
npm run android   # depois de qualquer mudança no site ou nas questões
npm run abrir     # abre o projeto no Android Studio
```

No Android Studio: **Run ▶** testa no celular; **Build > Generate Signed App Bundle** gera o `.aab` enviado à Play Store.

- Guarde a chave de assinatura (`.jks`) e a senha em lugar seguro, fora do git.
- A cada nova versão, aumente `versionCode` em `android/app/build.gradle`.
- O `appId` (`br.com.simuladocnhdf.app`) não pode mudar depois do primeiro envio.
- `loja/icone-512.png` é o ícone da ficha da loja.
