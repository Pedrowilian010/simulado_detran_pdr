const QUESTOES = [
  {
    "id": 1,
    "categoria": "Legislação",
    "enunciado": "Quando não houver sinalização regulamentando a velocidade, qual é a velocidade máxima permitida em uma via local?",
    "alternativas": [
      "20 km/h",
      "30 km/h",
      "40 km/h",
      "60 km/h"
    ],
    "correta": 1,
    "explicacao": "Art. 61 do CTB: vias locais, 30 km/h; coletoras, 40 km/h; arteriais, 60 km/h; vias de trânsito rápido, 80 km/h."
  },
  {
    "id": 2,
    "categoria": "Legislação",
    "enunciado": "Na ausência de sinalização, qual é a velocidade máxima permitida em uma via coletora?",
    "alternativas": [
      "30 km/h",
      "40 km/h",
      "60 km/h",
      "80 km/h"
    ],
    "correta": 1,
    "explicacao": "Art. 61 do CTB: via coletora, 40 km/h."
  },
  {
    "id": 3,
    "categoria": "Legislação",
    "enunciado": "Quanto ao uso do cinto de segurança, está correto afirmar que:",
    "alternativas": [
      "É obrigatório somente para o condutor",
      "É obrigatório para o condutor e passageiros do banco da frente",
      "É obrigatório para o condutor e todos os passageiros",
      "É dispensado em vias urbanas"
    ],
    "correta": 2,
    "explicacao": "Art. 65 do CTB: o uso do cinto é obrigatório para condutor e passageiros em todas as vias. Deixar de usá-lo é infração grave (art. 167)."
  },
  {
    "id": 4,
    "categoria": "Legislação",
    "enunciado": "A Carteira Nacional de Habilitação categoria B autoriza a conduzir veículos motorizados com peso bruto total de até:",
    "alternativas": [
      "2.000 kg",
      "3.500 kg",
      "5.000 kg",
      "6.000 kg"
    ],
    "correta": 1,
    "explicacao": "Art. 143 do CTB: a categoria B é para veículos de até 3.500 kg de PBT e lotação de até oito lugares, excluído o do motorista."
  },
  {
    "id": 5,
    "categoria": "Legislação",
    "enunciado": "Quantos pontos são computados na CNH por uma infração de natureza grave?",
    "alternativas": [
      "3 pontos",
      "4 pontos",
      "5 pontos",
      "7 pontos"
    ],
    "correta": 2,
    "explicacao": "Art. 259 do CTB: leve, 3 pontos; média, 4; grave, 5; gravíssima, 7."
  },
  {
    "id": 6,
    "categoria": "Legislação",
    "enunciado": "Conduzir veículo sob a influência de álcool é uma infração:",
    "alternativas": [
      "Leve",
      "Média",
      "Grave",
      "Gravíssima"
    ],
    "correta": 3,
    "explicacao": "Art. 165 do CTB: infração gravíssima, com multa e suspensão do direito de dirigir. Pode configurar também crime de trânsito (art. 306)."
  },
  {
    "id": 7,
    "categoria": "Legislação",
    "enunciado": "Em relação aos pedestres, o condutor deve:",
    "alternativas": [
      "Buzinar para que o pedestre apresse a travessia",
      "Parar o veículo para o pedestre que já iniciou a travessia na faixa",
      "Passar sempre que a faixa estiver vazia, mesmo que haja pedestre se aproximando",
      "Acelerar para não atrapalhar o trânsito"
    ],
    "correta": 1,
    "explicacao": "Arts. 70 e 214 do CTB: o condutor deve dar preferência ao pedestre que já está atravessando a faixa."
  },
  {
    "id": 8,
    "categoria": "Legislação",
    "enunciado": "A Carteira Nacional de Habilitação de condutor com 70 anos ou mais tem prazo de validade de:",
    "alternativas": [
      "1 ano",
      "3 anos",
      "5 anos",
      "10 anos"
    ],
    "correta": 1,
    "explicacao": "Art. 147 do CTB: 10 anos até 49 anos; 5 anos de 50 a 69; 3 anos a partir dos 70."
  },
  {
    "id": 9,
    "categoria": "Sinalização",
    "enunciado": "A placa de regulamentação 'Pare' (R-1) possui qual formato?",
    "alternativas": [
      "Circular",
      "Triangular",
      "Octogonal",
      "Retangular"
    ],
    "correta": 2,
    "explicacao": "A placa R-1 é a única octogonal, de fundo vermelho com letras brancas. Obriga a parada total do veículo."
  },
  {
    "id": 10,
    "categoria": "Sinalização",
    "enunciado": "As placas de advertência têm, em geral, qual formato e finalidade?",
    "alternativas": [
      "Circular, para proibir condutas",
      "Quadrado em losango, para alertar sobre perigos à frente",
      "Octogonal, para obrigar a parada",
      "Retangular, para indicar destinos"
    ],
    "correta": 1,
    "explicacao": "As placas de advertência têm forma quadrada (em losango), fundo amarelo e símbolos pretos, e alertam sobre situações potencialmente perigosas."
  },
  {
    "id": 11,
    "categoria": "Sinalização",
    "enunciado": "A linha amarela contínua no centro da pista indica que:",
    "alternativas": [
      "A ultrapassagem é permitida com cuidado",
      "A ultrapassagem é proibida",
      "A via é de mão única",
      "A velocidade mínima é de 60 km/h"
    ],
    "correta": 1,
    "explicacao": "A linha simples contínua amarela separa fluxos opostos e proíbe a ultrapassagem e a transposição."
  },
  {
    "id": 12,
    "categoria": "Direção defensiva",
    "enunciado": "Em caso de aquaplanagem, o condutor deve:",
    "alternativas": [
      "Frear bruscamente",
      "Acelerar para sair da situação",
      "Tirar o pé do acelerador gradualmente e segurar o volante com firmeza",
      "Girar o volante rapidamente para os lados"
    ],
    "correta": 2,
    "explicacao": "Frear ou esterçar bruscamente pode causar perda total de controle. O correto é reduzir a velocidade gradualmente, mantendo o volante firme e reto."
  },
  {
    "id": 13,
    "categoria": "Direção defensiva",
    "enunciado": "Em condições de chuva, neblina ou pista molhada, a distância de segurança em relação ao veículo da frente deve ser:",
    "alternativas": [
      "Diminuída",
      "Mantida igual à de pista seca",
      "Aumentada",
      "Irrelevante"
    ],
    "correta": 2,
    "explicacao": "Com pouca aderência e pouca visibilidade, a distância de frenagem é maior. Por isso, a distância de seguimento também deve aumentar."
  },
  {
    "id": 14,
    "categoria": "Direção defensiva",
    "enunciado": "Um dos princípios da direção defensiva é:",
    "alternativas": [
      "Antecipar-se aos riscos e prever as ações dos outros usuários da via",
      "Confiar que os outros motoristas sempre cumprirão as regras",
      "Priorizar a rapidez sobre a segurança",
      "Dirigir sempre no limite máximo de velocidade"
    ],
    "correta": 0,
    "explicacao": "A direção defensiva busca evitar acidentes por meio de conhecimento, atenção, previsão do perigo e ação preventiva."
  },
  {
    "id": 15,
    "categoria": "Primeiros socorros",
    "enunciado": "Ao presenciar um acidente com vítimas, qual é o primeiro procedimento?",
    "alternativas": [
      "Retirar imediatamente todas as vítimas do veículo",
      "Sinalizar o local e acionar o socorro especializado",
      "Dar água às vítimas",
      "Deixar o local para evitar problemas"
    ],
    "correta": 1,
    "explicacao": "Primeiro, garanta a segurança do local (sinalização) e acione o socorro: SAMU (192) ou Corpo de Bombeiros (193). Não mova vítimas sem necessidade."
  },
  {
    "id": 16,
    "categoria": "Primeiros socorros",
    "enunciado": "Em caso de hemorragia externa, o socorrista deve:",
    "alternativas": [
      "Lavar o ferimento com álcool",
      "Comprimir o local com pano limpo ou gaze",
      "Aplicar pó de café sobre o ferimento",
      "Esperar o sangramento parar sozinho"
    ],
    "correta": 1,
    "explicacao": "A compressão direta do ferimento com material limpo é a medida inicial para conter o sangramento, enquanto se aguarda o socorro."
  },
  {
    "id": 17,
    "categoria": "Primeiros socorros",
    "enunciado": "Em acidente com motociclista inconsciente, em relação ao capacete:",
    "alternativas": [
      "Deve ser retirado imediatamente, sempre",
      "Não deve ser retirado, salvo se houver necessidade de desobstruir as vias aéreas e por pessoa treinada",
      "Deve ser girado para verificar lesões",
      "Deve ser retirado para dar água"
    ],
    "correta": 1,
    "explicacao": "A remoção do capacete pode agravar lesões na coluna cervical. Só deve ser feita se necessário, por pessoa capacitada."
  },
  {
    "id": 18,
    "categoria": "Meio ambiente e cidadania",
    "enunciado": "Um veículo com motor desregulado e manutenção atrasada:",
    "alternativas": [
      "Não interfere no meio ambiente",
      "Emite mais poluentes e consome mais combustível",
      "Polui menos por andar mais devagar",
      "Só afeta o próprio condutor"
    ],
    "correta": 1,
    "explicacao": "A manutenção periódica reduz a emissão de poluentes e o consumo de combustível, além de aumentar a segurança."
  },
  {
    "id": 19,
    "categoria": "Mecânica",
    "enunciado": "A luz vermelha de óleo acesa no painel durante a condução indica:",
    "alternativas": [
      "Que o óleo está em excesso",
      "Baixa pressão do óleo, e o condutor deve parar com segurança e desligar o motor",
      "Que é hora de calibrar os pneus",
      "Que o freio de mão está acionado"
    ],
    "correta": 1,
    "explicacao": "A luz indica pressão insuficiente de óleo. Continuar rodando pode causar danos graves ao motor."
  },
  {
    "id": 20,
    "categoria": "Mecânica",
    "enunciado": "A calibragem correta dos pneus influencia:",
    "alternativas": [
      "Apenas o conforto do veículo",
      "Apenas o consumo de combustível",
      "A segurança, o desgaste dos pneus e o consumo de combustível",
      "Somente a aparência do veículo"
    ],
    "correta": 2,
    "explicacao": "Pneus com pressão incorreta aumentam o desgaste, prejudicam a estabilidade e a frenagem e elevam o consumo. Siga a pressão indicada no manual do veículo."
  },
  {
    "id": 21,
    "categoria": "Legislação",
    "enunciado": "O que significa a placa PARE?",
    "alternativas": [
      "Dê a preferência",
      "Parada obrigatória",
      "Proibido estacionar",
      "Sentido proibido"
    ],
    "correta": 1,
    "explicacao": "A placa PARE (R-1), a única octogonal, obriga a parar antes de entrar ou cruzar a via, mesmo que não venha ninguém."
  },
  {
    "id": 22,
    "categoria": "Legislação",
    "enunciado": "Dirigir sob efeito de álcool é:",
    "alternativas": [
      "Permitido em pequenas quantidades",
      "Infração leve",
      "Infração gravíssima",
      "Permitido durante o dia"
    ],
    "correta": 2,
    "explicacao": "Art. 165 do CTB: dirigir sob influência de álcool é infração gravíssima, com multa multiplicada e suspensão do direito de dirigir. Conforme o nível, também é crime (art. 306)."
  },
  {
    "id": 23,
    "categoria": "Legislação",
    "enunciado": "O uso do cinto de segurança é obrigatório:",
    "alternativas": [
      "Apenas nas rodovias",
      "Apenas para o motorista",
      "Para todos os ocupantes do veículo",
      "Apenas no banco dianteiro"
    ],
    "correta": 2,
    "explicacao": "Art. 65 do CTB: o cinto é obrigatório para o condutor e todos os passageiros, em todas as vias, inclusive no banco traseiro."
  },
  {
    "id": 24,
    "categoria": "Legislação",
    "enunciado": "Avançar o sinal vermelho é uma infração:",
    "alternativas": [
      "Leve",
      "Média",
      "Grave",
      "Gravíssima"
    ],
    "correta": 3,
    "explicacao": "Art. 208 do CTB: avançar o sinal vermelho ou o de parada obrigatória é infração gravíssima, pelo alto risco de colisão e atropelamento."
  },
  {
    "id": 25,
    "categoria": "Legislação",
    "enunciado": "A ultrapassagem, em regra, deve ser realizada:",
    "alternativas": [
      "Pela direita",
      "Pelo acostamento",
      "Pela esquerda",
      "Pela calçada"
    ],
    "correta": 2,
    "explicacao": "Art. 29, IX, do CTB: a ultrapassagem é feita pela esquerda. A exceção é quando o veículo da frente sinaliza que vai entrar à esquerda."
  },
  {
    "id": 26,
    "categoria": "Legislação",
    "enunciado": "A CNH é o documento que:",
    "alternativas": [
      "Identifica o proprietário do veículo",
      "Autoriza a condução de veículos conforme a categoria",
      "Substitui o documento do veículo",
      "Comprova o pagamento do IPVA"
    ],
    "correta": 1,
    "explicacao": "A CNH comprova que a pessoa foi aprovada nos exames e está habilitada a conduzir os veículos da categoria indicada."
  },
  {
    "id": 27,
    "categoria": "Legislação",
    "enunciado": "Estacionar sobre a calçada é:",
    "alternativas": [
      "Permitido por cinco minutos",
      "Infração de trânsito",
      "Permitido durante a noite",
      "Permitido com pisca-alerta"
    ],
    "correta": 1,
    "explicacao": "A calçada é reservada aos pedestres. Estacionar nela é infração (art. 181, VIII), mesmo por pouco tempo ou com o pisca-alerta ligado."
  },
  {
    "id": 28,
    "categoria": "Legislação",
    "enunciado": "O motorista deve dar preferência ao pedestre:",
    "alternativas": [
      "Na faixa de travessia, conforme as regras de preferência",
      "Apenas quando houver policial",
      "Somente durante o dia",
      "Apenas em rodovias"
    ],
    "correta": 0,
    "explicacao": "Art. 70 do CTB: quem atravessa na faixa tem prioridade, respeitado o semáforo onde houver."
  },
  {
    "id": 29,
    "categoria": "Legislação",
    "enunciado": "O uso da buzina deve ser feito:",
    "alternativas": [
      "De forma prolongada",
      "Para cumprimentar conhecidos",
      "Em toques breves, como advertência",
      "Para apressar pedestres"
    ],
    "correta": 2,
    "explicacao": "Art. 41 do CTB: a buzina serve como advertência, em toques breves, para evitar acidentes. Não serve para apressar nem cumprimentar."
  },
  {
    "id": 30,
    "categoria": "Legislação",
    "enunciado": "Dirigir sem possuir CNH ou permissão para dirigir é:",
    "alternativas": [
      "Infração leve",
      "Infração média",
      "Infração grave",
      "Infração gravíssima"
    ],
    "correta": 3,
    "explicacao": "Art. 162, I, do CTB: conduzir sem CNH ou Permissão para Dirigir é infração gravíssima, com multa multiplicada."
  },
  {
    "id": 31,
    "categoria": "Legislação",
    "enunciado": "O documento de licenciamento do veículo é:",
    "alternativas": [
      "RG",
      "CRLV",
      "CPF",
      "Título de eleitor"
    ],
    "correta": 1,
    "explicacao": "O CRLV (Certificado de Registro e Licenciamento de Veículo), hoje também digital, comprova que o veículo está licenciado para circular."
  },
  {
    "id": 32,
    "categoria": "Legislação",
    "enunciado": "A luz vermelha do semáforo significa:",
    "alternativas": [
      "Atenção",
      "Siga",
      "Pare",
      "Acelere"
    ],
    "correta": 2,
    "explicacao": "A luz vermelha indica parada obrigatória: o veículo deve ficar antes da linha de retenção até abrir o verde."
  },
  {
    "id": 33,
    "categoria": "Legislação",
    "enunciado": "A distância de segurança entre veículos serve para:",
    "alternativas": [
      "Evitar colisões",
      "Facilitar ultrapassagens perigosas",
      "Aumentar a velocidade",
      "Economizar combustível"
    ],
    "correta": 0,
    "explicacao": "A distância de segurança dá tempo e espaço para reagir e frear se o veículo da frente parar de repente."
  },
  {
    "id": 34,
    "categoria": "Legislação",
    "enunciado": "Dirigir utilizando o celular na mão é:",
    "alternativas": [
      "Permitido",
      "Infração média",
      "Infração gravíssima",
      "Infração leve"
    ],
    "correta": 2,
    "explicacao": "Art. 252, parágrafo único, do CTB: segurar ou manusear o celular ao dirigir é infração gravíssima, pois tira as mãos, os olhos e a atenção da via."
  },
  {
    "id": 35,
    "categoria": "Legislação",
    "enunciado": "O condutor deve utilizar a seta:",
    "alternativas": [
      "Apenas em rodovias",
      "Antes de mudar de direção ou faixa",
      "Somente à noite",
      "Apenas quando houver outros veículos"
    ],
    "correta": 1,
    "explicacao": "Art. 35 do CTB: antes de qualquer manobra, como virar ou trocar de faixa, o condutor deve avisar os demais com a seta."
  },
  {
    "id": 36,
    "categoria": "Legislação",
    "enunciado": "A placa de proibido estacionar indica:",
    "alternativas": [
      "Estacionamento permitido",
      "Proibição de estacionar",
      "Parada obrigatória",
      "Proibido ultrapassar"
    ],
    "correta": 1,
    "explicacao": "A letra E cortada por uma faixa vermelha (R-6a) proíbe estacionar. A parada rápida para embarque e desembarque continua permitida."
  },
  {
    "id": 37,
    "categoria": "Legislação",
    "enunciado": "O capacete é obrigatório para:",
    "alternativas": [
      "Motoristas de automóveis",
      "Motociclistas e passageiros de motocicletas",
      "Ciclistas em qualquer situação",
      "Motoristas de ônibus"
    ],
    "correta": 1,
    "explicacao": "O capacete protege a cabeça em quedas e é obrigatório para o condutor e o passageiro de motocicletas e similares (arts. 54 e 55 do CTB)."
  },
  {
    "id": 38,
    "categoria": "Legislação",
    "enunciado": "A Permissão para Dirigir (PPD) tem validade de:",
    "alternativas": [
      "3 meses",
      "6 meses",
      "1 ano",
      "2 anos"
    ],
    "correta": 2,
    "explicacao": "Art. 148 do CTB: a PPD vale por 1 ano. A CNH definitiva só é concedida se o condutor não cometer infração grave ou gravíssima nem repetir infração média nesse período."
  },
  {
    "id": 39,
    "categoria": "Legislação",
    "enunciado": "O motorista que desrespeita a sinalização pode receber:",
    "alternativas": [
      "Apenas advertência verbal",
      "Multa e outras penalidades previstas",
      "Apenas uma orientação",
      "Nenhuma punição"
    ],
    "correta": 1,
    "explicacao": "O descumprimento da sinalização é infração e pode gerar multa, pontos na CNH e outras penalidades e medidas previstas no CTB."
  },
  {
    "id": 40,
    "categoria": "Legislação",
    "enunciado": "A finalidade principal do Código de Trânsito Brasileiro é:",
    "alternativas": [
      "Arrecadar impostos",
      "Organizar e regulamentar o trânsito",
      "Aumentar a velocidade nas vias",
      "Facilitar estacionamento"
    ],
    "correta": 1,
    "explicacao": "O CTB organiza o trânsito, define direitos, deveres e infrações e tem como prioridade a segurança e a preservação da vida."
  },
  {
    "id": 41,
    "categoria": "Sinalização",
    "enunciado": "As placas de regulamentação geralmente possuem:",
    "alternativas": [
      "Fundo azul",
      "Fundo branco, bordas vermelhas e símbolos pretos",
      "Fundo verde",
      "Fundo laranja"
    ],
    "correta": 1,
    "explicacao": "O padrão das placas de regulamentação é fundo branco, borda vermelha e símbolo preto. PARE e Dê a Preferência são exceções de formato."
  },
  {
    "id": 42,
    "categoria": "Sinalização",
    "enunciado": "A placa triangular invertida significa:",
    "alternativas": [
      "Pare",
      "Dê a preferência",
      "Proibido virar",
      "Sentido obrigatório"
    ],
    "correta": 1,
    "explicacao": "O triângulo com o vértice para baixo (R-2) manda dar a preferência: reduza e, se vier alguém pela outra via, pare."
  },
  {
    "id": 43,
    "categoria": "Sinalização",
    "enunciado": "A placa com a letra E cortada indica:",
    "alternativas": [
      "Estacionamento permitido",
      "Estacionamento proibido",
      "Hospital",
      "Escola"
    ],
    "correta": 1,
    "explicacao": "O E significa estacionamento e a faixa vermelha que o corta indica proibição."
  },
  {
    "id": 44,
    "categoria": "Sinalização",
    "enunciado": "A placa de curva acentuada indica:",
    "alternativas": [
      "Uma curva perigosa à frente",
      "Estacionamento",
      "Área de descanso",
      "Cruzamento ferroviário"
    ],
    "correta": 0,
    "explicacao": "É uma placa de advertência: avisa sobre a curva para que o condutor reduza a velocidade antes de chegar a ela."
  },
  {
    "id": 45,
    "categoria": "Sinalização",
    "enunciado": "A placa de sentido proibido indica:",
    "alternativas": [
      "Trânsito permitido",
      "Proibição de entrar naquela via ou sentido",
      "Velocidade mínima",
      "Pista dupla"
    ],
    "correta": 1,
    "explicacao": "A placa de sentido proibido (R-3) impede a entrada na via ou no sentido sinalizado, por exemplo na contramão de uma via de mão única."
  },
  {
    "id": 46,
    "categoria": "Sinalização",
    "enunciado": "A sinalização horizontal é feita:",
    "alternativas": [
      "Por placas suspensas",
      "Por marcas pintadas no pavimento",
      "Por semáforos",
      "Por apitos"
    ],
    "correta": 1,
    "explicacao": "Sinalização horizontal é a aplicada no chão: linhas, faixas, setas, símbolos e legendas pintados no pavimento."
  },
  {
    "id": 47,
    "categoria": "Sinalização",
    "enunciado": "A faixa amarela contínua no centro da pista geralmente indica:",
    "alternativas": [
      "Ultrapassagem permitida",
      "Proibição de ultrapassagem no trecho",
      "Estacionamento permitido",
      "Área exclusiva de pedestres"
    ],
    "correta": 1,
    "explicacao": "A linha amarela separa sentidos opostos e, quando contínua, indica que não se pode ultrapassar por ali."
  },
  {
    "id": 48,
    "categoria": "Sinalização",
    "enunciado": "A placa de travessia de pedestres serve para:",
    "alternativas": [
      "Avisar sobre a presença de pedestres",
      "Proibir pedestres",
      "Indicar posto de combustível",
      "Indicar velocidade máxima"
    ],
    "correta": 0,
    "explicacao": "É uma placa de advertência: alerta o condutor para que reduza a velocidade e fique atento a pessoas atravessando."
  },
  {
    "id": 49,
    "categoria": "Sinalização",
    "enunciado": "A placa de lombada alerta sobre:",
    "alternativas": [
      "Uma ponte",
      "Uma elevação na pista",
      "Uma curva",
      "Um túnel"
    ],
    "correta": 1,
    "explicacao": "A placa de lombada avisa sobre a elevação na pista, para que o condutor reduza antes e não perca o controle nem danifique o veículo."
  },
  {
    "id": 50,
    "categoria": "Sinalização",
    "enunciado": "A placa de hospital indica:",
    "alternativas": [
      "Área de lazer",
      "Serviço de saúde",
      "Restaurante",
      "Oficina mecânica"
    ],
    "correta": 1,
    "explicacao": "É uma placa de indicação de serviço, que mostra ao usuário onde há atendimento de saúde."
  },
  {
    "id": 51,
    "categoria": "Sinalização",
    "enunciado": "O semáforo amarelo significa:",
    "alternativas": [
      "Acelerar",
      "Atenção, preparando-se para parar com segurança",
      "Estacionar",
      "Trânsito livre"
    ],
    "correta": 1,
    "explicacao": "O amarelo avisa que o sinal vai fechar. Pare, a menos que já não seja possível fazê-lo com segurança."
  },
  {
    "id": 52,
    "categoria": "Sinalização",
    "enunciado": "A luz verde do semáforo significa:",
    "alternativas": [
      "Parada obrigatória",
      "Atenção",
      "Permissão para seguir, observadas as condições de segurança",
      "Proibido passar"
    ],
    "correta": 2,
    "explicacao": "O verde autoriza seguir, mas não dispensa a atenção: não se deve avançar se o cruzamento estiver bloqueado ou houver pedestres atravessando."
  },
  {
    "id": 53,
    "categoria": "Sinalização",
    "enunciado": "A placa de velocidade máxima estabelece:",
    "alternativas": [
      "Velocidade mínima",
      "Velocidade máxima permitida",
      "Velocidade recomendada",
      "Velocidade exclusiva para caminhões"
    ],
    "correta": 1,
    "explicacao": "A placa de velocidade máxima (R-19) é de regulamentação: o limite indicado é obrigatório."
  },
  {
    "id": 54,
    "categoria": "Sinalização",
    "enunciado": "A sinalização feita por gestos de agentes de trânsito:",
    "alternativas": [
      "Não precisa ser obedecida",
      "Prevalece sobre os demais sinais de trânsito",
      "Vale somente para pedestres",
      "É apenas uma recomendação"
    ],
    "correta": 1,
    "explicacao": "Art. 89 do CTB: as ordens do agente de trânsito prevalecem sobre os semáforos, as demais sinalizações e as regras de circulação."
  },
  {
    "id": 55,
    "categoria": "Sinalização",
    "enunciado": "A placa de pista escorregadia alerta para:",
    "alternativas": [
      "Risco de derrapagem",
      "Proibido estacionar",
      "Área escolar",
      "Pista exclusiva"
    ],
    "correta": 0,
    "explicacao": "A placa adverte que o piso pode reduzir a aderência, principalmente quando molhado. Reduza a velocidade e evite freadas e manobras bruscas."
  },
  {
    "id": 56,
    "categoria": "Direção defensiva",
    "enunciado": "Direção defensiva é:",
    "alternativas": [
      "Dirigir em alta velocidade",
      "Dirigir prevenindo acidentes",
      "Ultrapassar sempre que possível",
      "Utilizar a buzina constantemente"
    ],
    "correta": 1,
    "explicacao": "Direção defensiva é dirigir de modo a evitar acidentes, apesar das condições adversas e dos erros dos outros."
  },
  {
    "id": 57,
    "categoria": "Direção defensiva",
    "enunciado": "Em dias de chuva, o motorista deve:",
    "alternativas": [
      "Aumentar a velocidade",
      "Reduzir a velocidade e aumentar a distância de segurança",
      "Frear bruscamente",
      "Desligar os faróis"
    ],
    "correta": 1,
    "explicacao": "A água reduz a aderência e a visibilidade, o que aumenta a distância necessária para parar."
  },
  {
    "id": 58,
    "categoria": "Direção defensiva",
    "enunciado": "Aquaplanagem acontece quando:",
    "alternativas": [
      "O motor esquenta",
      "Os pneus perdem contato com o pavimento devido à água",
      "O combustível acaba",
      "O freio trava"
    ],
    "correta": 1,
    "explicacao": "Na aquaplanagem, forma-se uma lâmina de água entre o pneu e o asfalto, e o condutor perde o controle da direção e dos freios."
  },
  {
    "id": 59,
    "categoria": "Direção defensiva",
    "enunciado": "Em caso de neblina, deve-se utilizar:",
    "alternativas": [
      "Farol alto",
      "Farol baixo",
      "Apenas luz interna",
      "Pisca-alerta durante todo o percurso"
    ],
    "correta": 1,
    "explicacao": "O farol baixo ilumina a pista sem ofuscar. O farol alto reflete nas gotas da neblina e piora a visão."
  },
  {
    "id": 60,
    "categoria": "Direção defensiva",
    "enunciado": "Ao dirigir à noite, o motorista deve:",
    "alternativas": [
      "Olhar diretamente para os faróis dos outros veículos",
      "Redobrar a atenção",
      "Aumentar a velocidade",
      "Apagar os faróis"
    ],
    "correta": 1,
    "explicacao": "À noite a visibilidade é menor, é mais difícil avaliar distâncias e há mais risco de sono e ofuscamento."
  },
  {
    "id": 61,
    "categoria": "Direção defensiva",
    "enunciado": "O que é ponto cego?",
    "alternativas": [
      "Uma falha no motor",
      "Área que não pode ser observada diretamente pelos espelhos",
      "Uma mancha no para-brisa",
      "Um defeito no pneu"
    ],
    "correta": 1,
    "explicacao": "Ponto cego é a área ao redor do veículo que os espelhos não mostram. Por isso é preciso virar a cabeça e conferir antes de mudar de faixa."
  },
  {
    "id": 62,
    "categoria": "Direção defensiva",
    "enunciado": "Ao perceber um veículo muito próximo atrás, o condutor deve:",
    "alternativas": [
      "Frear bruscamente",
      "Manter a calma e evitar manobras bruscas",
      "Acelerar excessivamente",
      "Fazer movimentos perigosos"
    ],
    "correta": 1,
    "explicacao": "Frear bruscamente pode causar colisão traseira. Mantenha a calma e, quando for seguro, facilite a passagem."
  },
  {
    "id": 63,
    "categoria": "Direção defensiva",
    "enunciado": "Pneus carecas podem causar:",
    "alternativas": [
      "Maior aderência",
      "Perda de estabilidade e aquaplanagem",
      "Economia de combustível garantida",
      "Melhor frenagem"
    ],
    "correta": 1,
    "explicacao": "Sem sulcos, o pneu não escoa a água nem agarra bem ao piso, o que favorece derrapagens e aquaplanagem."
  },
  {
    "id": 64,
    "categoria": "Direção defensiva",
    "enunciado": "Ao se aproximar de uma escola, o motorista deve:",
    "alternativas": [
      "Aumentar a velocidade",
      "Reduzir a velocidade e redobrar a atenção",
      "Buzinar constantemente",
      "Ultrapassar rapidamente"
    ],
    "correta": 1,
    "explicacao": "Crianças podem atravessar de repente. Em velocidade baixa há mais tempo para reagir e a parada é mais curta."
  },
  {
    "id": 65,
    "categoria": "Direção defensiva",
    "enunciado": "A fadiga ao volante pode provocar:",
    "alternativas": [
      "Maior concentração",
      "Diminuição dos reflexos",
      "Melhor visão",
      "Mais atenção"
    ],
    "correta": 1,
    "explicacao": "O cansaço diminui a atenção e torna as reações mais lentas, podendo levar o condutor a cochilar."
  },
  {
    "id": 66,
    "categoria": "Direção defensiva",
    "enunciado": "Ao realizar uma curva, o motorista deve:",
    "alternativas": [
      "Frear bruscamente dentro da curva",
      "Reduzir a velocidade antes de entrar nela",
      "Acelerar ao máximo",
      "Desligar o motor"
    ],
    "correta": 1,
    "explicacao": "Reduzindo antes, o veículo entra estável na curva. Frear forte dentro dela pode fazer perder a aderência."
  },
  {
    "id": 67,
    "categoria": "Direção defensiva",
    "enunciado": "A distância de reação é:",
    "alternativas": [
      "A distância percorrida durante o tempo de reação do motorista",
      "A distância total de frenagem",
      "A distância entre duas cidades",
      "A distância percorrida após estacionar"
    ],
    "correta": 0,
    "explicacao": "É o quanto o veículo anda entre o condutor perceber o perigo e começar a agir, por exemplo pisando no freio."
  },
  {
    "id": 68,
    "categoria": "Direção defensiva",
    "enunciado": "A distância de frenagem é:",
    "alternativas": [
      "A distância percorrida desde que o motorista vê o perigo",
      "A distância percorrida após acionar os freios até parar",
      "A distância entre os retrovisores",
      "A distância de ultrapassagem"
    ],
    "correta": 1,
    "explicacao": "É o trecho percorrido desde o acionamento dos freios até a parada total. Aumenta com a velocidade, a pista molhada e pneus ou freios ruins."
  },
  {
    "id": 69,
    "categoria": "Direção defensiva",
    "enunciado": "O uso do retrovisor é importante para:",
    "alternativas": [
      "Apenas estacionar",
      "Observar o trânsito ao redor",
      "Verificar o combustível",
      "Controlar o motor"
    ],
    "correta": 1,
    "explicacao": "Os retrovisores mostram o que acontece atrás e nas laterais, informação essencial antes de qualquer manobra."
  },
  {
    "id": 70,
    "categoria": "Direção defensiva",
    "enunciado": "Em uma descida acentuada, deve-se:",
    "alternativas": [
      "Descer em ponto morto",
      "Utilizar marcha adequada e freio motor",
      "Desligar o motor",
      "Descer com o veículo desengrenado"
    ],
    "correta": 1,
    "explicacao": "O freio motor, com marcha engrenada, segura o veículo e evita superaquecer os freios. Descer em ponto morto é infração (art. 231, IX, do CTB)."
  },
  {
    "id": 71,
    "categoria": "Primeiros socorros",
    "enunciado": "Ao presenciar um acidente com vítimas, a primeira atitude deve ser:",
    "alternativas": [
      "Retirar as vítimas imediatamente",
      "Sinalizar o local e acionar o socorro",
      "Dar água às vítimas",
      "Remover os veículos"
    ],
    "correta": 1,
    "explicacao": "Sinalizar evita um novo acidente, e chamar o socorro garante atendimento especializado. Mexer nas vítimas sem preparo pode agravar as lesões."
  },
  {
    "id": 72,
    "categoria": "Primeiros socorros",
    "enunciado": "Em caso de acidente, deve-se ligar para o SAMU pelo número:",
    "alternativas": [
      "190",
      "192",
      "193",
      "199"
    ],
    "correta": 1,
    "explicacao": "192 é o SAMU. Os demais mais usados são 190 (Polícia Militar), 191 (PRF) e 193 (Bombeiros)."
  },
  {
    "id": 73,
    "categoria": "Primeiros socorros",
    "enunciado": "Ao encontrar uma vítima inconsciente, deve-se:",
    "alternativas": [
      "Dar água",
      "Sacudir a vítima",
      "Acionar o socorro e verificar a situação sem movimentá-la desnecessariamente",
      "Levantá-la imediatamente"
    ],
    "correta": 2,
    "explicacao": "Movimentar sem necessidade pode agravar lesões na coluna. Chame o socorro e observe se a vítima respira."
  },
  {
    "id": 74,
    "categoria": "Primeiros socorros",
    "enunciado": "Em caso de hemorragia externa, deve-se:",
    "alternativas": [
      "Fazer compressão direta com material limpo",
      "Dar medicamentos",
      "Oferecer alimentos",
      "Lavar com combustível"
    ],
    "correta": 0,
    "explicacao": "A compressão direta sobre o ferimento, com pano limpo, é a forma mais eficaz de conter o sangramento até o socorro chegar."
  },
  {
    "id": 75,
    "categoria": "Primeiros socorros",
    "enunciado": "Uma vítima com suspeita de fratura deve:",
    "alternativas": [
      "Ser movimentada rapidamente",
      "Ter o membro massageado",
      "Ser mantida imóvel até a chegada do socorro",
      "Caminhar para melhorar a circulação"
    ],
    "correta": 2,
    "explicacao": "Mover o membro fraturado pode deslocar o osso e lesar vasos e nervos, além de aumentar a dor."
  },
  {
    "id": 76,
    "categoria": "Primeiros socorros",
    "enunciado": "Em caso de acidente com motociclista, deve-se:",
    "alternativas": [
      "Retirar imediatamente o capacete",
      "Evitar retirar o capacete e aguardar socorro especializado",
      "Oferecer água",
      "Colocar a vítima em pé"
    ],
    "correta": 1,
    "explicacao": "Retirar o capacete sem técnica pode movimentar o pescoço e agravar uma lesão na coluna."
  },
  {
    "id": 77,
    "categoria": "Primeiros socorros",
    "enunciado": "O número dos Bombeiros é:",
    "alternativas": [
      "190",
      "192",
      "193",
      "197"
    ],
    "correta": 2,
    "explicacao": "193 é o número do Corpo de Bombeiros, acionado em incêndios, resgates e vítimas presas nas ferragens."
  },
  {
    "id": 78,
    "categoria": "Primeiros socorros",
    "enunciado": "A sinalização do local do acidente serve para:",
    "alternativas": [
      "Evitar novos acidentes",
      "Aumentar o trânsito",
      "Facilitar fotografias",
      "Impedir a chegada do socorro"
    ],
    "correta": 0,
    "explicacao": "A sinalização avisa os outros condutores a tempo de reduzir, protegendo as vítimas e quem presta socorro."
  },
  {
    "id": 79,
    "categoria": "Primeiros socorros",
    "enunciado": "Em caso de queimadura, deve-se:",
    "alternativas": [
      "Aplicar pasta de dente",
      "Passar manteiga",
      "Resfriar com água corrente e procurar atendimento adequado",
      "Estourar as bolhas"
    ],
    "correta": 2,
    "explicacao": "A água corrente resfria a pele e limita o dano. Pasta, manteiga e outras substâncias contaminam, e estourar bolhas facilita infecções."
  },
  {
    "id": 80,
    "categoria": "Primeiros socorros",
    "enunciado": "Ao encontrar uma vítima com suspeita de lesão na coluna, deve-se:",
    "alternativas": [
      "Movimentar seu pescoço",
      "Evitar movimentá-la e aguardar socorro",
      "Sentá-la imediatamente",
      "Fazer massagem nas costas"
    ],
    "correta": 1,
    "explicacao": "Qualquer movimento, principalmente do pescoço, pode lesar a medula e causar paralisia."
  },
  {
    "id": 81,
    "categoria": "Primeiros socorros",
    "enunciado": "É correto oferecer água a uma vítima inconsciente?",
    "alternativas": [
      "Sim, sempre",
      "Não",
      "Apenas em acidentes leves",
      "Somente se estiver calor"
    ],
    "correta": 1,
    "explicacao": "Uma pessoa inconsciente não consegue engolir com segurança e pode engasgar ou aspirar o líquido."
  },
  {
    "id": 82,
    "categoria": "Primeiros socorros",
    "enunciado": "Em caso de parada cardiorrespiratória, deve-se:",
    "alternativas": [
      "Esperar a vítima acordar",
      "Acionar o socorro e iniciar RCP se souber ou seguindo orientação do atendente",
      "Dar água",
      "Colocar a vítima sentada"
    ],
    "correta": 1,
    "explicacao": "Na parada cardiorrespiratória cada minuto conta: as compressões mantêm o sangue circulando até a chegada do socorro."
  },
  {
    "id": 83,
    "categoria": "Primeiros socorros",
    "enunciado": "O primeiro objetivo do atendimento no local do acidente é:",
    "alternativas": [
      "Evitar novos acidentes e preservar vidas",
      "Liberar a pista rapidamente a qualquer custo",
      "Retirar todos os veículos",
      "Identificar os culpados"
    ],
    "correta": 0,
    "explicacao": "A prioridade é proteger a vida: evitar que o acidente gere outros e garantir o atendimento. A apuração de culpa vem depois."
  },
  {
    "id": 84,
    "categoria": "Primeiros socorros",
    "enunciado": "Em caso de sangramento pelo nariz após acidente, deve-se:",
    "alternativas": [
      "Inclinar a cabeça para trás",
      "Manter a cabeça levemente inclinada para frente e buscar atendimento",
      "Deitar a vítima de barriga para cima",
      "Colocar objetos no nariz"
    ],
    "correta": 1,
    "explicacao": "Com a cabeça inclinada para a frente, o sangue escorre para fora. Para trás, pode ser engolido ou aspirado."
  },
  {
    "id": 85,
    "categoria": "Primeiros socorros",
    "enunciado": "A vítima de acidente deve ser retirada do veículo:",
    "alternativas": [
      "Sempre",
      "Apenas por curiosidade",
      "Quando houver risco imediato ou orientação adequada de socorro",
      "Para facilitar o trânsito"
    ],
    "correta": 2,
    "explicacao": "A retirada sem técnica pode agravar lesões. Só se justifica diante de perigo, como incêndio, ou com orientação do socorro."
  },
  {
    "id": 86,
    "categoria": "Mecânica",
    "enunciado": "A função da embreagem é:",
    "alternativas": [
      "Controlar os faróis",
      "Ligar e desligar a transmissão da força do motor",
      "Resfriar o motor",
      "Acionar os limpadores"
    ],
    "correta": 1,
    "explicacao": "A embreagem desacopla o motor do câmbio para permitir arrancar, parar e trocar de marcha."
  },
  {
    "id": 87,
    "categoria": "Mecânica",
    "enunciado": "O óleo do motor serve para:",
    "alternativas": [
      "Lubrificar as peças",
      "Aumentar o barulho",
      "Esfriar os pneus",
      "Limpar os vidros"
    ],
    "correta": 0,
    "explicacao": "O óleo forma uma película entre as peças móveis, reduzindo atrito e desgaste, e ajuda a retirar calor e impurezas."
  },
  {
    "id": 88,
    "categoria": "Mecânica",
    "enunciado": "A bateria do veículo tem a função de:",
    "alternativas": [
      "Armazenar energia elétrica",
      "Lubrificar o motor",
      "Controlar os freios",
      "Resfriar o radiador"
    ],
    "correta": 0,
    "explicacao": "A bateria guarda energia para dar a partida e alimentar os equipamentos com o motor desligado."
  },
  {
    "id": 89,
    "categoria": "Mecânica",
    "enunciado": "O radiador faz parte do sistema de:",
    "alternativas": [
      "Direção",
      "Arrefecimento",
      "Freios",
      "Transmissão"
    ],
    "correta": 1,
    "explicacao": "O radiador resfria o líquido que circula pelo motor, mantendo a temperatura de trabalho."
  },
  {
    "id": 90,
    "categoria": "Mecânica",
    "enunciado": "Os amortecedores servem para:",
    "alternativas": [
      "Diminuir os movimentos das molas e melhorar a estabilidade",
      "Aumentar a velocidade",
      "Controlar a buzina",
      "Ligar o motor"
    ],
    "correta": 0,
    "explicacao": "Os amortecedores controlam o vaivém das molas e mantêm os pneus em contato com o solo."
  },
  {
    "id": 91,
    "categoria": "Mecânica",
    "enunciado": "Pneus com pressão inadequada podem provocar:",
    "alternativas": [
      "Maior segurança",
      "Desgaste irregular e prejuízo à estabilidade",
      "Melhor frenagem sempre",
      "Aumento da vida útil em qualquer situação"
    ],
    "correta": 1,
    "explicacao": "Pneu murcho ou cheio demais gasta de forma desigual e prejudica a dirigibilidade, a frenagem e o consumo."
  },
  {
    "id": 92,
    "categoria": "Mecânica",
    "enunciado": "O sistema ABS serve para:",
    "alternativas": [
      "Evitar o travamento das rodas durante a frenagem",
      "Aumentar o consumo",
      "Controlar a temperatura",
      "Acionar os faróis"
    ],
    "correta": 0,
    "explicacao": "O ABS alivia e reaplica a pressão rapidamente para as rodas não travarem, permitindo desviar durante a frenagem."
  },
  {
    "id": 93,
    "categoria": "Mecânica",
    "enunciado": "A luz de óleo acesa no painel pode indicar:",
    "alternativas": [
      "Falta de pressão do óleo",
      "Tanque cheio",
      "Porta aberta",
      "Farol ligado"
    ],
    "correta": 0,
    "explicacao": "A luz avisa que o óleo não está chegando com pressão às peças. Pare com segurança e desligue o motor para não danificá-lo."
  },
  {
    "id": 94,
    "categoria": "Mecânica",
    "enunciado": "A função do alternador é:",
    "alternativas": [
      "Carregar a bateria e alimentar o sistema elétrico",
      "Controlar a direção",
      "Acionar os freios",
      "Lubrificar o motor"
    ],
    "correta": 0,
    "explicacao": "O alternador gera eletricidade com o motor funcionando, alimentando os equipamentos e recarregando a bateria."
  },
  {
    "id": 95,
    "categoria": "Mecânica",
    "enunciado": "O filtro de ar serve para:",
    "alternativas": [
      "Filtrar o ar que entra no motor",
      "Filtrar o combustível do tanque",
      "Resfriar os pneus",
      "Controlar o escapamento"
    ],
    "correta": 0,
    "explicacao": "Ele retém poeira e sujeira antes que o ar entre no motor, evitando desgaste e consumo excessivo."
  },
  {
    "id": 96,
    "categoria": "Mecânica",
    "enunciado": "A falta de água ou líquido de arrefecimento pode causar:",
    "alternativas": [
      "Superaquecimento do motor",
      "Aumento da potência",
      "Melhora da lubrificação",
      "Redução do desgaste dos pneus"
    ],
    "correta": 0,
    "explicacao": "Sem líquido suficiente o calor do motor não é dissipado, podendo causar danos graves."
  },
  {
    "id": 97,
    "categoria": "Mecânica",
    "enunciado": "A vela de ignição é responsável por:",
    "alternativas": [
      "Produzir a centelha que inicia a combustão nos motores a gasolina e flex",
      "Frear o veículo",
      "Carregar a bateria",
      "Controlar a suspensão"
    ],
    "correta": 0,
    "explicacao": "A vela solta a faísca que inflama a mistura de ar e combustível dentro dos cilindros."
  },
  {
    "id": 98,
    "categoria": "Mecânica",
    "enunciado": "O velocímetro indica:",
    "alternativas": [
      "A temperatura do motor",
      "A velocidade do veículo",
      "O nível de óleo",
      "A quantidade de combustível"
    ],
    "correta": 1,
    "explicacao": "O velocímetro mostra a velocidade em km/h. Temperatura, óleo e combustível têm indicadores próprios."
  },
  {
    "id": 99,
    "categoria": "Mecânica",
    "enunciado": "A função dos freios é:",
    "alternativas": [
      "Aumentar a velocidade",
      "Reduzir a velocidade ou parar o veículo",
      "Melhorar a iluminação",
      "Controlar o combustível"
    ],
    "correta": 1,
    "explicacao": "Os freios transformam o movimento em calor por atrito, diminuindo a velocidade ou parando o veículo."
  },
  {
    "id": 100,
    "categoria": "Mecânica",
    "enunciado": "A manutenção preventiva serve para:",
    "alternativas": [
      "Evitar problemas e aumentar a segurança",
      "Aumentar o consumo",
      "Eliminar a necessidade de revisões",
      "Substituir os documentos do veículo"
    ],
    "correta": 0,
    "explicacao": "Revisar antes de quebrar evita panes e acidentes e costuma sair mais barato que o conserto."
  },
  {
    "id": 101,
    "categoria": "Meio ambiente e cidadania",
    "enunciado": "A fumaça excessiva dos veículos contribui para:",
    "alternativas": [
      "Melhorar o ar",
      "Aumentar a poluição atmosférica",
      "Diminuir o aquecimento global",
      "Melhorar a visibilidade"
    ],
    "correta": 1,
    "explicacao": "A fumaça leva gases e partículas que poluem o ar e prejudicam a saúde."
  },
  {
    "id": 102,
    "categoria": "Meio ambiente e cidadania",
    "enunciado": "Uma atitude que ajuda a preservar o meio ambiente é:",
    "alternativas": [
      "Jogar lixo na rua",
      "Manter o veículo regulado",
      "Retirar o catalisador",
      "Acelerar desnecessariamente"
    ],
    "correta": 1,
    "explicacao": "Motor regulado queima melhor o combustível, consome menos e polui menos."
  },
  {
    "id": 103,
    "categoria": "Meio ambiente e cidadania",
    "enunciado": "O uso excessivo da buzina provoca:",
    "alternativas": [
      "Poluição sonora",
      "Poluição da água",
      "Melhoria do trânsito",
      "Economia de combustível"
    ],
    "correta": 0,
    "explicacao": "Ruído excessivo é poluição sonora: causa estresse, atrapalha o sono e prejudica a audição."
  },
  {
    "id": 104,
    "categoria": "Meio ambiente e cidadania",
    "enunciado": "O catalisador tem a função de:",
    "alternativas": [
      "Reduzir a emissão de gases poluentes",
      "Aumentar o barulho",
      "Melhorar os freios",
      "Aumentar a velocidade"
    ],
    "correta": 0,
    "explicacao": "O catalisador transforma parte dos gases tóxicos do escapamento em substâncias menos nocivas."
  },
  {
    "id": 105,
    "categoria": "Meio ambiente e cidadania",
    "enunciado": "Jogar lixo pela janela do veículo é:",
    "alternativas": [
      "Uma atitude correta",
      "Uma infração e prejudica o meio ambiente",
      "Permitido em rodovias",
      "Permitido em baixa velocidade"
    ],
    "correta": 1,
    "explicacao": "Art. 172 do CTB: atirar objetos ou substâncias do veículo é infração. O lixo também polui e pode causar acidentes."
  },
  {
    "id": 106,
    "categoria": "Meio ambiente e cidadania",
    "enunciado": "A direção econômica ajuda a:",
    "alternativas": [
      "Aumentar o consumo",
      "Reduzir o consumo de combustível",
      "Aumentar a poluição",
      "Desgastar os pneus rapidamente"
    ],
    "correta": 1,
    "explicacao": "Acelerar com suavidade, trocar de marcha na hora certa e evitar freadas bruscas gasta menos combustível."
  },
  {
    "id": 107,
    "categoria": "Meio ambiente e cidadania",
    "enunciado": "Respeitar ciclistas e pedestres é uma atitude de:",
    "alternativas": [
      "Competição",
      "Cidadania",
      "Desobediência",
      "Imprudência"
    ],
    "correta": 1,
    "explicacao": "Respeitar os usuários mais vulneráveis é dever de todos e demonstra convivência responsável no trânsito."
  },
  {
    "id": 108,
    "categoria": "Meio ambiente e cidadania",
    "enunciado": "O transporte coletivo contribui para:",
    "alternativas": [
      "Aumentar o número de veículos individuais",
      "Reduzir a quantidade de carros nas ruas",
      "Aumentar os congestionamentos necessariamente",
      "Eliminar as leis de trânsito"
    ],
    "correta": 1,
    "explicacao": "Um ônibus leva o equivalente a muitos carros, o que reduz congestionamentos e poluição."
  },
  {
    "id": 109,
    "categoria": "Meio ambiente e cidadania",
    "enunciado": "A poluição sonora pode ser causada por:",
    "alternativas": [
      "Uso excessivo da buzina",
      "Manutenção dos pneus",
      "Uso do cinto",
      "Sinalização correta"
    ],
    "correta": 0,
    "explicacao": "A buzina usada sem necessidade aumenta o ruído urbano."
  },
  {
    "id": 110,
    "categoria": "Meio ambiente e cidadania",
    "enunciado": "A manutenção do escapamento é importante para:",
    "alternativas": [
      "Evitar ruídos e emissões inadequadas",
      "Aumentar a fumaça",
      "Aumentar o barulho",
      "Melhorar a buzina"
    ],
    "correta": 0,
    "explicacao": "O escapamento em bom estado abafa o ruído do motor e direciona os gases corretamente."
  },
  {
    "id": 111,
    "categoria": "Legislação",
    "enunciado": "Em um cruzamento sem sinalização, entre vias de mesma importância, a preferência geralmente é:",
    "alternativas": [
      "De quem vem pela esquerda",
      "De quem vem pela direita",
      "Do veículo maior",
      "Do veículo mais rápido"
    ],
    "correta": 1,
    "explicacao": "Art. 29, III, \"c\", do CTB: sem sinalização, tem preferência quem vem pela direita. Em rodovia ou rotatória valem regras próprias."
  },
  {
    "id": 112,
    "categoria": "Legislação",
    "enunciado": "Ao ouvir a sirene de uma ambulância em serviço de urgência, o motorista deve:",
    "alternativas": [
      "Disputar espaço",
      "Facilitar a passagem, deslocando-se para a direita e parando se necessário",
      "Aumentar a velocidade",
      "Ignorar a sirene"
    ],
    "correta": 1,
    "explicacao": "Art. 29, VII, do CTB: veículos de emergência em serviço, com alarme e luzes, têm prioridade. Libere a faixa da esquerda e pare se preciso."
  },
  {
    "id": 113,
    "categoria": "Legislação",
    "enunciado": "O acostamento deve ser utilizado:",
    "alternativas": [
      "Para ultrapassagens",
      "Para circulação normal",
      "Em situações permitidas, como emergências",
      "Para estacionar em qualquer momento"
    ],
    "correta": 2,
    "explicacao": "O acostamento serve para parada em emergências e, onde não há calçada, para pedestres e ciclistas. Trafegar ou ultrapassar por ele é infração."
  },
  {
    "id": 114,
    "categoria": "Legislação",
    "enunciado": "Ao se aproximar de uma passagem de nível ferroviária, o motorista deve:",
    "alternativas": [
      "Acelerar",
      "Redobrar a atenção e respeitar a sinalização",
      "Buzinar e atravessar",
      "Parar sobre os trilhos"
    ],
    "correta": 1,
    "explicacao": "O trem não consegue parar a tempo e tem preferência. O condutor deve parar antes da linha férrea e só atravessar com segurança (art. 212 do CTB)."
  },
  {
    "id": 115,
    "categoria": "Legislação",
    "enunciado": "O pisca-alerta deve ser utilizado:",
    "alternativas": [
      "Em qualquer situação de chuva",
      "Em situações de emergência ou conforme permitido pela regulamentação",
      "Durante toda a viagem",
      "Para estacionar em local proibido"
    ],
    "correta": 1,
    "explicacao": "O pisca-alerta indica emergência, veículo imobilizado ou situação determinada pela sinalização (art. 40 do CTB)."
  },
  {
    "id": 116,
    "categoria": "Direção defensiva",
    "enunciado": "A principal função dos retrovisores é:",
    "alternativas": [
      "Observar o trânsito atrás e ao redor do veículo",
      "Enfeitar o veículo",
      "Controlar o combustível",
      "Medir a velocidade"
    ],
    "correta": 0,
    "explicacao": "Os retrovisores ampliam a visão para trás e para os lados, necessária antes de mudar de faixa, virar ou parar."
  },
  {
    "id": 117,
    "categoria": "Legislação",
    "enunciado": "Crianças menores de 10 anos que ainda não tenham atingido 1,45 m devem ser transportadas:",
    "alternativas": [
      "No banco dianteiro, sempre",
      "No banco traseiro, utilizando dispositivo de retenção adequado à idade, peso e altura, conforme a legislação",
      "No colo de um adulto",
      "Sem cinto em trajetos curtos"
    ],
    "correta": 1,
    "explicacao": "Art. 64 do CTB: abaixo de 10 anos e de 1,45 m, a criança vai no banco traseiro com bebê-conforto, cadeirinha ou assento de elevação, salvo exceções regulamentadas."
  },
  {
    "id": 118,
    "categoria": "Legislação",
    "enunciado": "O motorista deve parar o veículo quando:",
    "alternativas": [
      "O semáforo estiver verde",
      "O agente de trânsito determinar a parada",
      "Houver uma placa de indicação turística",
      "O veículo da frente estiver distante"
    ],
    "correta": 1,
    "explicacao": "O condutor deve obedecer à ordem de parada do agente (art. 195 do CTB). Fugir de bloqueio policial é infração gravíssima."
  },
  {
    "id": 119,
    "categoria": "Direção defensiva",
    "enunciado": "A direção defensiva exige do motorista:",
    "alternativas": [
      "Atenção, previsão e prudência",
      "Pressa e velocidade",
      "Competição",
      "Distração"
    ],
    "correta": 0,
    "explicacao": "O condutor defensivo fica atento, prevê os riscos e age com calma para evitá-los."
  },
  {
    "id": 120,
    "categoria": "Direção defensiva",
    "enunciado": "O principal objetivo da segurança no trânsito é:",
    "alternativas": [
      "Chegar mais rápido",
      "Evitar multas apenas",
      "Preservar vidas e prevenir acidentes",
      "Facilitar ultrapassagens"
    ],
    "correta": 2,
    "explicacao": "O foco da segurança no trânsito é proteger a vida e a integridade das pessoas."
  },
  {
    "id": 121,
    "categoria": "Sinalização",
    "enunciado": "A placa de regulamentação mostrada na imagem tem qual significado?",
    "imagem": "imagens/proibUltrapassar.svg",
    "alternativas": [
      "Proibido ultrapassar",
      "Proibido trânsito de veículos",
      "Início de pista dupla",
      "Ultrapassagem obrigatória pela direita"
    ],
    "correta": 0,
    "explicacao": "Proíbe a ultrapassagem de outros veículos no trecho em que está colocada."
  },
  {
    "id": 122,
    "categoria": "Legislação",
    "enunciado": "Ao encontrar a placa mostrada, o condutor deve:",
    "imagem": "imagens/proibUltrapassar.svg",
    "alternativas": [
      "Ultrapassar apenas se usar a buzina",
      "Manter-se atrás do veículo da frente, sem ultrapassá-lo",
      "Ultrapassar apenas pela direita",
      "Aumentar a velocidade para ultrapassar logo"
    ],
    "correta": 1,
    "explicacao": "É a placa R-7, proibido ultrapassar: no trecho, não se pode passar o veículo que segue à frente."
  },
  {
    "id": 123,
    "categoria": "Sinalização",
    "enunciado": "Qual é a proibição indicada pela placa da imagem?",
    "imagem": "imagens/proibVirarEsq.svg",
    "alternativas": [
      "Conversão à direita",
      "Retorno",
      "Conversão à esquerda",
      "Ultrapassagem pela esquerda"
    ],
    "correta": 2,
    "explicacao": "A seta virando à esquerda, cortada pela faixa vermelha, proíbe a conversão à esquerda (R-4a)."
  },
  {
    "id": 124,
    "categoria": "Legislação",
    "enunciado": "Quem deseja entrar à esquerda e encontra a placa mostrada deve:",
    "imagem": "imagens/proibVirarEsq.svg",
    "alternativas": [
      "Entrar à esquerda com cuidado",
      "Parar e buzinar para pedir autorização",
      "Dar ré até a esquina anterior",
      "Seguir por outro caminho permitido para chegar ao destino"
    ],
    "correta": 3,
    "explicacao": "A placa proíbe apenas aquele movimento. Siga e use um percurso permitido para chegar ao destino."
  },
  {
    "id": 125,
    "categoria": "Sinalização",
    "enunciado": "A placa da imagem proíbe:",
    "imagem": "imagens/proibVirarDir.svg",
    "alternativas": [
      "Virar à direita",
      "Virar à esquerda",
      "Seguir em frente",
      "Estacionar à direita"
    ],
    "correta": 0,
    "explicacao": "A seta virando à direita, cortada pela faixa vermelha, proíbe a conversão à direita (R-4b)."
  },
  {
    "id": 126,
    "categoria": "Sinalização",
    "enunciado": "A placa mostrada na imagem significa:",
    "imagem": "imagens/proibRetornar.svg",
    "alternativas": [
      "Retorno obrigatório",
      "Proibido fazer retorno",
      "Proibido virar à direita",
      "Curva em U à frente"
    ],
    "correta": 1,
    "explicacao": "A seta em forma de U cortada proíbe o retorno (R-5a)."
  },
  {
    "id": 127,
    "categoria": "Legislação",
    "enunciado": "Realizar retorno em local onde há a placa da imagem é:",
    "imagem": "imagens/proibRetornar.svg",
    "alternativas": [
      "Permitido se não houver trânsito",
      "Permitido à noite",
      "Infração, por desrespeito à sinalização de regulamentação",
      "Permitido com o pisca-alerta ligado"
    ],
    "correta": 2,
    "explicacao": "Desobedecer à placa que proíbe o retorno é infração (art. 206 do CTB), independentemente do horário ou do movimento."
  },
  {
    "id": 128,
    "categoria": "Sinalização",
    "enunciado": "A placa circular de fundo azul, borda vermelha e um X vermelho significa:",
    "imagem": "imagens/paradaProibida.svg",
    "alternativas": [
      "Proibido apenas estacionar",
      "Estacionamento regulamentado",
      "Parada obrigatória",
      "Proibido parar e estacionar"
    ],
    "correta": 3,
    "explicacao": "O X (R-6c) proíbe parar e estacionar. Uma única faixa diagonal proibiria apenas o estacionamento."
  },
  {
    "id": 129,
    "categoria": "Legislação",
    "enunciado": "No trecho sinalizado com a placa da imagem, o condutor:",
    "imagem": "imagens/paradaProibida.svg",
    "alternativas": [
      "Não pode parar nem estacionar o veículo",
      "Pode parar, desde que não estacione",
      "Pode estacionar por até cinco minutos",
      "Pode estacionar à noite"
    ],
    "correta": 0,
    "explicacao": "No trecho com R-6c não é permitido nem estacionar nem fazer a parada rápida para embarque e desembarque."
  },
  {
    "id": 130,
    "categoria": "Sinalização",
    "enunciado": "A placa da imagem proíbe o trânsito de:",
    "imagem": "imagens/proibBicicleta.svg",
    "alternativas": [
      "Motocicletas",
      "Bicicletas",
      "Pedestres",
      "Caminhões"
    ],
    "correta": 1,
    "explicacao": "O símbolo de bicicleta cortado em placa de borda vermelha proíbe o trânsito de bicicletas (R-12)."
  },
  {
    "id": 131,
    "categoria": "Sinalização",
    "enunciado": "O que a placa mostrada proíbe?",
    "imagem": "imagens/proibPedestre.svg",
    "alternativas": [
      "O trânsito de ciclistas",
      "O estacionamento",
      "O trânsito de pedestres",
      "A parada de ônibus"
    ],
    "correta": 2,
    "explicacao": "A figura de pedestre cortada proíbe o trânsito a pé no local (R-29)."
  },
  {
    "id": 132,
    "categoria": "Sinalização",
    "enunciado": "A placa circular azul com seta para cima indica:",
    "imagem": "imagens/sentidoFrente.svg",
    "alternativas": [
      "Proibido seguir em frente",
      "Fim de pista",
      "Retorno permitido",
      "Siga em frente (sentido obrigatório)"
    ],
    "correta": 3,
    "explicacao": "A placa circular azul com seta branca impõe uma obrigação: seguir na direção indicada."
  },
  {
    "id": 133,
    "categoria": "Sinalização",
    "enunciado": "As placas circulares de fundo azul e símbolo branco são placas de:",
    "imagem": "imagens/sentidoFrente.svg",
    "alternativas": [
      "Regulamentação, indicando obrigação",
      "Advertência",
      "Indicação de serviços",
      "Atrativos turísticos"
    ],
    "correta": 0,
    "explicacao": "As placas de obrigação, mesmo com fundo azul, pertencem ao grupo de regulamentação e devem ser obedecidas."
  },
  {
    "id": 134,
    "categoria": "Sinalização",
    "enunciado": "A placa mostrada determina que o condutor:",
    "imagem": "imagens/sentidoEsq.svg",
    "alternativas": [
      "Vire à direita",
      "Vire à esquerda",
      "Faça o retorno",
      "Pare"
    ],
    "correta": 1,
    "explicacao": "A seta para a esquerda em placa de obrigação determina a conversão à esquerda."
  },
  {
    "id": 135,
    "categoria": "Sinalização",
    "enunciado": "A placa da imagem indica obrigação de:",
    "imagem": "imagens/sentidoDir.svg",
    "alternativas": [
      "Virar à esquerda",
      "Seguir em frente",
      "Virar à direita",
      "Dar a preferência"
    ],
    "correta": 2,
    "explicacao": "A seta para a direita em placa de obrigação determina a conversão à direita."
  },
  {
    "id": 136,
    "categoria": "Sinalização",
    "enunciado": "A placa de advertência mostrada alerta para:",
    "imagem": "imagens/cruzamento.svg",
    "alternativas": [
      "Passagem de pedestres",
      "Hospital próximo",
      "Início de pista dupla",
      "Cruzamento de vias à frente"
    ],
    "correta": 3,
    "explicacao": "O losango amarelo com uma cruz adverte sobre um cruzamento: reduza e observe os dois lados."
  },
  {
    "id": 137,
    "categoria": "Sinalização",
    "enunciado": "A placa de advertência da imagem indica:",
    "imagem": "imagens/interT.svg",
    "alternativas": [
      "Interseção em T à frente",
      "Fim da pista",
      "Retorno à frente",
      "Pista estreita"
    ],
    "correta": 0,
    "explicacao": "O desenho em T mostra que a via termina em outra: será preciso virar à direita ou à esquerda."
  },
  {
    "id": 138,
    "categoria": "Sinalização",
    "enunciado": "O desenho da placa alerta para:",
    "imagem": "imagens/bifurcY.svg",
    "alternativas": [
      "Cruzamento ferroviário",
      "Bifurcação em Y à frente",
      "Rotatória",
      "Início de pista dupla"
    ],
    "correta": 1,
    "explicacao": "O desenho em Y avisa que a via se divide em duas. Escolha a direção com antecedência."
  },
  {
    "id": 139,
    "categoria": "Sinalização",
    "enunciado": "A placa de advertência mostrada indica:",
    "imagem": "imagens/curvaS.svg",
    "alternativas": [
      "Estrada de terra",
      "Ponte estreita",
      "Curvas em S à frente",
      "Cruzamento de vias"
    ],
    "correta": 2,
    "explicacao": "O traçado sinuoso com duas curvas opostas indica uma sequência de curvas em S."
  },
  {
    "id": 140,
    "categoria": "Direção defensiva",
    "enunciado": "Diante da placa da imagem, o condutor deve:",
    "imagem": "imagens/curvaS.svg",
    "alternativas": [
      "Acelerar para sair logo do trecho",
      "Ultrapassar o veículo da frente",
      "Parar no acostamento",
      "Reduzir a velocidade e redobrar a atenção"
    ],
    "correta": 3,
    "explicacao": "A advertência pede cautela: reduza antes das curvas, mantenha-se na faixa e não ultrapasse sem visibilidade."
  },
  {
    "id": 141,
    "categoria": "Sinalização",
    "enunciado": "O que significa a placa de advertência com um semáforo desenhado?",
    "imagem": "imagens/semAdv.svg",
    "alternativas": [
      "Semáforo à frente",
      "Posto de fiscalização",
      "Passagem de nível",
      "Velocidade controlada por radar"
    ],
    "correta": 0,
    "explicacao": "A placa amarela com o desenho de um semáforo avisa que há um mais adiante, para o condutor se preparar para parar."
  },
  {
    "id": 142,
    "categoria": "Sinalização",
    "enunciado": "A placa da imagem avisa que:",
    "imagem": "imagens/maoDupla.svg",
    "alternativas": [
      "A via passará a ter mão única",
      "A via à frente passa a ter trânsito nos dois sentidos",
      "Haverá proibição de ultrapassagem",
      "Começa uma pista dupla com canteiro"
    ],
    "correta": 1,
    "explicacao": "As setas em sentidos opostos avisam que a via passa a ter mão dupla: mantenha-se à direita."
  },
  {
    "id": 143,
    "categoria": "Sinalização",
    "enunciado": "A placa mostrada alerta para:",
    "imagem": "imagens/estreitamento.svg",
    "alternativas": [
      "Alargamento de pista",
      "Ponte móvel",
      "Estreitamento de pista à frente",
      "Trecho em obras"
    ],
    "correta": 2,
    "explicacao": "As linhas que se aproximam mostram que a pista vai ficar mais estreita. Reduza e dê atenção a quem vem."
  },
  {
    "id": 144,
    "categoria": "Sinalização",
    "enunciado": "A placa azul da imagem informa que há:",
    "imagem": "imagens/abastecimento.svg",
    "alternativas": [
      "Posto policial",
      "Borracharia",
      "Posto de saúde",
      "Posto de abastecimento"
    ],
    "correta": 3,
    "explicacao": "A bomba de combustível em placa azul informa a existência de um posto."
  },
  {
    "id": 145,
    "categoria": "Sinalização",
    "enunciado": "As placas de serviços auxiliares, como a mostrada, são do grupo:",
    "imagem": "imagens/abastecimento.svg",
    "alternativas": [
      "Sinalização de indicação",
      "Sinalização de regulamentação",
      "Sinalização de advertência",
      "Sinalização temporária de obras"
    ],
    "correta": 0,
    "explicacao": "Placas de serviços auxiliares informam onde há apoio ao usuário. Fazem parte da sinalização de indicação."
  },
  {
    "id": 146,
    "categoria": "Sinalização",
    "enunciado": "O símbolo de garfo e faca na placa azul indica:",
    "imagem": "imagens/restaurante.svg",
    "alternativas": [
      "Hotel",
      "Restaurante",
      "Área de camping",
      "Ponto de ônibus"
    ],
    "correta": 1,
    "explicacao": "O garfo e a faca são o símbolo de serviço de alimentação."
  },
  {
    "id": 147,
    "categoria": "Sinalização",
    "enunciado": "A placa retangular verde da imagem é uma placa de:",
    "imagem": "imagens/destinoVerde.svg",
    "alternativas": [
      "Regulamentação",
      "Advertência",
      "Indicação, de orientação de destino",
      "Obras"
    ],
    "correta": 2,
    "explicacao": "Placas verdes orientam o trajeto, informando direções e destinos."
  },
  {
    "id": 148,
    "categoria": "Sinalização",
    "enunciado": "O que informa a placa mostrada?",
    "imagem": "imagens/destinoVerde.svg",
    "alternativas": [
      "A velocidade máxima da via",
      "A proibição de parar",
      "A localização de um posto de fiscalização",
      "O nome do destino e a distância até ele"
    ],
    "correta": 3,
    "explicacao": "A placa mostra o destino e quantos quilômetros faltam para chegar a ele."
  },
  {
    "id": 149,
    "categoria": "Sinalização",
    "enunciado": "A placa de fundo marrom com o nome de um local indica:",
    "imagem": "imagens/turistico.svg",
    "alternativas": [
      "Atrativo turístico ou cultural",
      "Obras na pista",
      "Rodovia federal",
      "Posto policial"
    ],
    "correta": 0,
    "explicacao": "O fundo marrom é o padrão das placas de atrativos turísticos."
  },
  {
    "id": 150,
    "categoria": "Sinalização",
    "enunciado": "A sinalização de fundo laranja, como a da imagem, é usada em:",
    "imagem": "imagens/obras.svg",
    "alternativas": [
      "Locais de estacionamento",
      "Obras e situações temporárias na via",
      "Regulamentação de velocidade",
      "Serviços de abastecimento"
    ],
    "correta": 1,
    "explicacao": "A cor laranja destaca a sinalização de obras, que altera temporariamente as condições da via."
  },
  {
    "id": 151,
    "categoria": "Sinalização",
    "enunciado": "As duas linhas amarelas contínuas no centro da pista significam:",
    "imagem": "imagens/duplaContinua.svg",
    "alternativas": [
      "Ultrapassagem livre nos dois sentidos",
      "Estacionamento permitido",
      "Ultrapassagem proibida nos dois sentidos",
      "Faixa exclusiva de ônibus"
    ],
    "correta": 2,
    "explicacao": "Linha amarela separa sentidos opostos. Sendo dupla e contínua, ninguém pode ultrapassar cruzando-a."
  },
  {
    "id": 152,
    "categoria": "Legislação",
    "enunciado": "Ultrapassar um veículo cruzando a marcação da imagem é infração:",
    "imagem": "imagens/duplaContinua.svg",
    "alternativas": [
      "Leve",
      "Média",
      "Grave",
      "Gravíssima"
    ],
    "correta": 3,
    "explicacao": "Art. 203 do CTB: ultrapassar pela contramão onde há linha dupla contínua ou simples contínua amarela."
  },
  {
    "id": 153,
    "categoria": "Sinalização",
    "enunciado": "Em uma linha dupla central, uma contínua e outra tracejada, a ultrapassagem é:",
    "imagem": "imagens/mista.svg",
    "alternativas": [
      "Permitida somente a quem estiver do lado da linha tracejada",
      "Permitida a quem estiver do lado da linha contínua",
      "Proibida para todos",
      "Permitida para todos"
    ],
    "correta": 0,
    "explicacao": "Vale a linha do seu lado: quem tem a tracejada pode ultrapassar, quem tem a contínua não."
  },
  {
    "id": 154,
    "categoria": "Sinalização",
    "enunciado": "A linha amarela tracejada no centro da pista indica:",
    "imagem": "imagens/tracejadaAm.svg",
    "alternativas": [
      "Ultrapassagem proibida",
      "Ultrapassagem permitida, quando houver segurança",
      "Proibido parar",
      "Pista exclusiva de ônibus"
    ],
    "correta": 1,
    "explicacao": "A linha amarela separa sentidos opostos e, sendo tracejada, permite ultrapassar quando houver segurança."
  },
  {
    "id": 155,
    "categoria": "Sinalização",
    "enunciado": "A linha branca contínua entre faixas do mesmo sentido indica:",
    "imagem": "imagens/brancaCont.svg",
    "alternativas": [
      "Permissão de mudar de faixa",
      "Estacionamento permitido",
      "Proibição de mudar de faixa no trecho",
      "Via de mão dupla"
    ],
    "correta": 2,
    "explicacao": "A linha branca separa faixas do mesmo sentido. Contínua, indica que não se deve trocar de faixa."
  },
  {
    "id": 156,
    "categoria": "Sinalização",
    "enunciado": "A linha branca tracejada entre duas faixas do mesmo sentido permite:",
    "imagem": "imagens/brancaTrac.svg",
    "alternativas": [
      "Estacionar entre as faixas",
      "Parar sobre a linha",
      "Trafegar em sentido contrário",
      "Mudar de faixa, com segurança"
    ],
    "correta": 3,
    "explicacao": "A linha tracejada permite a transposição, desde que sinalizada e feita com segurança."
  },
  {
    "id": 157,
    "categoria": "Sinalização",
    "enunciado": "A linha branca contínua transversal à pista, antes do cruzamento, é a:",
    "imagem": "imagens/retencao.svg",
    "alternativas": [
      "Linha de retenção",
      "Faixa de pedestres",
      "Linha de bordo",
      "Linha de ultrapassagem"
    ],
    "correta": 0,
    "explicacao": "A linha de retenção marca o limite onde o veículo deve parar no semáforo ou na parada obrigatória."
  },
  {
    "id": 158,
    "categoria": "Legislação",
    "enunciado": "Ao parar diante de um semáforo vermelho, o veículo deve ficar:",
    "imagem": "imagens/retencao.svg",
    "alternativas": [
      "Com as rodas dianteiras sobre a linha",
      "Antes da linha de retenção",
      "Após a linha, no meio do cruzamento",
      "Sobre a faixa de pedestres"
    ],
    "correta": 1,
    "explicacao": "Parando antes da linha de retenção, o veículo não invade a faixa de pedestres nem o cruzamento."
  },
  {
    "id": 159,
    "categoria": "Sinalização",
    "enunciado": "A área pintada com listras diagonais, como a da imagem, indica:",
    "imagem": "imagens/zebrado.svg",
    "alternativas": [
      "Local de estacionamento rotativo",
      "Faixa exclusiva de motos",
      "Área em que o veículo não deve circular nem estacionar",
      "Ponto de parada de ônibus"
    ],
    "correta": 2,
    "explicacao": "O zebrado marca uma área onde não se deve circular, usada para canalizar o fluxo e separar movimentos."
  },
  {
    "id": 160,
    "categoria": "Sinalização",
    "enunciado": "A seta pintada no pavimento, como na imagem, indica:",
    "imagem": "imagens/setaPav.svg",
    "alternativas": [
      "Local de estacionamento",
      "Pista exclusiva de ônibus",
      "Proibição de parar",
      "O movimento que os veículos da faixa devem fazer"
    ],
    "correta": 3,
    "explicacao": "As setas no pavimento orientam o posicionamento e indicam os movimentos da faixa, como seguir em frente ou virar."
  },
  {
    "id": 161,
    "categoria": "Sinalização",
    "enunciado": "O semáforo com luz amarela intermitente (piscante) indica:",
    "imagem": "imagens/amareloPisc.svg",
    "alternativas": [
      "Atenção: siga com cautela, observando a via",
      "Parada obrigatória",
      "Via totalmente livre",
      "Fim do semáforo"
    ],
    "correta": 0,
    "explicacao": "O amarelo piscante não obriga a parar, mas alerta: reduza, observe e siga com cuidado respeitando as regras de preferência."
  },
  {
    "id": 162,
    "categoria": "Sinalização",
    "enunciado": "A seta verde para a esquerda no semáforo permite:",
    "imagem": "imagens/setaVerde.svg",
    "alternativas": [
      "Fazer retorno em qualquer lugar",
      "Converter à esquerda",
      "Converter à direita",
      "Estacionar à esquerda"
    ],
    "correta": 1,
    "explicacao": "A seta verde libera apenas o movimento na direção que aponta."
  },
  {
    "id": 163,
    "categoria": "Sinalização",
    "enunciado": "O boneco vermelho no semáforo de pedestres indica:",
    "imagem": "imagens/pedVermelho.svg",
    "alternativas": [
      "Que a travessia está liberada",
      "Que o semáforo está com defeito",
      "Que o pedestre não deve iniciar a travessia",
      "Que o pedestre deve correr"
    ],
    "correta": 2,
    "explicacao": "O boneco vermelho indica que a travessia não está liberada. Quando pisca, quem já começou deve concluí-la."
  },
  {
    "id": 164,
    "categoria": "Legislação",
    "enunciado": "Ao converter com o semáforo de pedestres aberto, como na imagem, o condutor deve:",
    "imagem": "imagens/pedVerde.svg",
    "alternativas": [
      "Passar rapidamente antes dos pedestres",
      "Buzinar para eles esperarem",
      "Parar sobre a faixa de pedestres",
      "Dar passagem aos pedestres que estão atravessando"
    ],
    "correta": 3,
    "explicacao": "Art. 214 do CTB: o pedestre que está atravessando tem preferência, inclusive diante de quem converte."
  },
  {
    "id": 165,
    "categoria": "Mecânica",
    "enunciado": "O símbolo da imagem, aceso no painel, indica:",
    "imagem": "imagens/bateria.svg",
    "alternativas": [
      "Falha no sistema de carga da bateria",
      "Baixo nível de combustível",
      "Falta de óleo",
      "Freio de estacionamento acionado"
    ],
    "correta": 0,
    "explicacao": "O símbolo de bateria indica que ela não está sendo carregada, geralmente por falha no alternador ou na correia."
  },
  {
    "id": 166,
    "categoria": "Mecânica",
    "enunciado": "Se a luz da bateria acender durante a viagem, o ideal é:",
    "imagem": "imagens/bateria.svg",
    "alternativas": [
      "Ignorar, pois é só um aviso de revisão",
      "Procurar uma oficina o quanto antes, pois a bateria pode não estar sendo carregada",
      "Trocar o óleo imediatamente",
      "Acelerar para recarregar a bateria"
    ],
    "correta": 1,
    "explicacao": "Sem recarga, o veículo usa só a energia da bateria e pode parar. Procure assistência logo."
  },
  {
    "id": 167,
    "categoria": "Mecânica",
    "enunciado": "O símbolo de termômetro aceso em vermelho no painel indica:",
    "imagem": "imagens/temperatura.svg",
    "alternativas": [
      "Pneu murcho",
      "Combustível na reserva",
      "Superaquecimento do motor",
      "Revisão programada"
    ],
    "correta": 2,
    "explicacao": "O termômetro vermelho avisa que o motor está quente demais. Pare com segurança e desligue-o para evitar danos."
  },
  {
    "id": 168,
    "categoria": "Mecânica",
    "enunciado": "Se a luz da temperatura do motor acender, o condutor deve:",
    "imagem": "imagens/temperatura.svg",
    "alternativas": [
      "Continuar o trajeto normalmente",
      "Acelerar para esfriar o motor",
      "Abrir logo a tampa do radiador, com o motor quente",
      "Parar em local seguro e desligar o motor"
    ],
    "correta": 3,
    "explicacao": "Abrir o radiador quente é perigoso: o líquido sob pressão pode causar queimaduras graves."
  },
  {
    "id": 169,
    "categoria": "Mecânica",
    "enunciado": "A luz do painel com ponto de exclamação dentro de um círculo pode indicar:",
    "imagem": "imagens/freioLuz.svg",
    "alternativas": [
      "Problema no sistema de freios ou freio de estacionamento acionado",
      "Pneus vazios",
      "Falha no airbag",
      "Porta aberta"
    ],
    "correta": 0,
    "explicacao": "Esse símbolo alerta para o freio de estacionamento acionado ou falha nos freios, como fluido baixo. Verifique antes de seguir."
  },
  {
    "id": 170,
    "categoria": "Mecânica",
    "enunciado": "Antes de iniciar a marcha, o condutor deve verificar se o freio de estacionamento:",
    "imagem": "imagens/freioLuz.svg",
    "alternativas": [
      "Está acionado para reduzir o consumo",
      "Está totalmente liberado",
      "Está acionado até o carro aquecer",
      "Não influencia na partida"
    ],
    "correta": 1,
    "explicacao": "Rodar com o freio de mão puxado, mesmo parcialmente, desgasta e superaquece os freios e aumenta o consumo."
  },
  {
    "id": 171,
    "categoria": "Mecânica",
    "enunciado": "A luz 'ABS' acesa no painel indica:",
    "imagem": "imagens/absLuz.svg",
    "alternativas": [
      "Combustível acabando",
      "Superaquecimento",
      "Possível falha no sistema antitravamento dos freios",
      "Falta de óleo"
    ],
    "correta": 2,
    "explicacao": "A luz ABS que permanece acesa indica falha no sistema. O freio comum funciona, mas as rodas podem travar."
  },
  {
    "id": 172,
    "categoria": "Mecânica",
    "enunciado": "O símbolo de pessoa com cinto no painel acende para avisar:",
    "imagem": "imagens/cintoLuz.svg",
    "alternativas": [
      "Que o airbag foi desligado",
      "Que há criança no banco traseiro",
      "Que o freio está acionado",
      "Que o cinto de segurança não está afivelado"
    ],
    "correta": 3,
    "explicacao": "É o lembrete de cinto: alguém no veículo, em geral o condutor, está sem o cinto afivelado."
  },
  {
    "id": 173,
    "categoria": "Mecânica",
    "enunciado": "A luz com símbolo de bomba de combustível indica:",
    "imagem": "imagens/combLuz.svg",
    "alternativas": [
      "Nível baixo de combustível",
      "Falta de óleo",
      "Superaquecimento",
      "Falha na bateria"
    ],
    "correta": 0,
    "explicacao": "A bomba de combustível acesa indica que o tanque está na reserva. Ficar sem combustível na via é infração (art. 180 do CTB)."
  },
  {
    "id": 174,
    "categoria": "Legislação",
    "enunciado": "Em uma rotatória como a da imagem, tem preferência o veículo:",
    "imagem": "imagens/rotatoria.svg",
    "alternativas": [
      "Que está entrando",
      "Que já está circulando na rotatória",
      "Mais rápido",
      "Maior"
    ],
    "correta": 1,
    "explicacao": "Art. 29 do CTB: quando uma via for contornada por veículos, a preferência é de quem já está na rotatória."
  },
  {
    "id": 175,
    "categoria": "Direção defensiva",
    "enunciado": "Ao deixar a rotatória, o condutor deve:",
    "imagem": "imagens/rotatoria.svg",
    "alternativas": [
      "Frear bruscamente",
      "Buzinar ao sair",
      "Sinalizar a saída com antecedência",
      "Parar sobre a faixa interna"
    ],
    "correta": 2,
    "explicacao": "A seta antes de sair avisa os demais veículos e os pedestres sobre a sua trajetória."
  },
  {
    "id": 176,
    "categoria": "Direção defensiva",
    "enunciado": "O dispositivo mostrado na imagem serve para:",
    "imagem": "imagens/triangulo.svg",
    "alternativas": [
      "Indicar local de estacionamento",
      "Aumentar a visibilidade do farol",
      "Substituir o cinto de segurança",
      "Sinalizar o veículo parado na via em situação de emergência"
    ],
    "correta": 3,
    "explicacao": "O triângulo de segurança, equipamento obrigatório, avisa de longe que há um veículo parado."
  },
  {
    "id": 177,
    "categoria": "Direção defensiva",
    "enunciado": "Em caso de pane na pista, o condutor deve:",
    "imagem": "imagens/triangulo.svg",
    "alternativas": [
      "Acionar o pisca-alerta e posicionar o triângulo a uma distância segura",
      "Ficar atrás do veículo, na pista",
      "Deixar o veículo sem sinalização",
      "Apenas ligar o rádio"
    ],
    "correta": 0,
    "explicacao": "O pisca-alerta e o triângulo avisam quem se aproxima a tempo de reduzir e desviar."
  },
  {
    "id": 178,
    "categoria": "Sinalização",
    "enunciado": "A placa mostrada proíbe o trânsito de:",
    "imagem": "imagens/proibCaminhao.svg",
    "alternativas": [
      "Ônibus",
      "Caminhões",
      "Motocicletas",
      "Automóveis"
    ],
    "correta": 1,
    "explicacao": "O símbolo de caminhão cortado proíbe o trânsito desses veículos (R-9)."
  },
  {
    "id": 179,
    "categoria": "Sinalização",
    "enunciado": "A placa da imagem indica:",
    "imagem": "imagens/altura.svg",
    "alternativas": [
      "Largura máxima permitida",
      "Comprimento mínimo",
      "Altura máxima permitida para os veículos",
      "Velocidade mínima"
    ],
    "correta": 2,
    "explicacao": "A medida entre setas na vertical indica a altura máxima (R-15). Veículos mais altos não podem passar."
  },
  {
    "id": 180,
    "categoria": "Sinalização",
    "enunciado": "Qual restrição a placa mostrada impõe?",
    "imagem": "imagens/largura.svg",
    "alternativas": [
      "Altura máxima permitida",
      "Peso máximo permitido",
      "Distância mínima entre veículos",
      "Largura máxima permitida"
    ],
    "correta": 3,
    "explicacao": "A medida entre setas na horizontal limita a largura dos veículos (R-16)."
  },
  {
    "id": 181,
    "categoria": "Sinalização",
    "enunciado": "A placa com um número seguido de 't' indica:",
    "imagem": "imagens/peso.svg",
    "alternativas": [
      "Peso bruto total máximo permitido",
      "Velocidade máxima",
      "Altura máxima",
      "Distância de segurança"
    ],
    "correta": 0,
    "explicacao": "O \"t\" significa toneladas: é o limite de peso bruto total permitido (R-14)."
  },
  {
    "id": 182,
    "categoria": "Sinalização",
    "enunciado": "A faixa pintada com a palavra ÔNIBUS indica:",
    "imagem": "imagens/faixaOnibus.svg",
    "alternativas": [
      "Ponto de parada para qualquer veículo",
      "Faixa de uso exclusivo de ônibus",
      "Faixa de estacionamento",
      "Faixa para motocicletas"
    ],
    "correta": 1,
    "explicacao": "A legenda ÔNIBUS reserva a faixa a esses veículos. Circular nela sem autorização é infração (art. 184 do CTB)."
  },
  {
    "id": 183,
    "categoria": "Sinalização",
    "enunciado": "A faixa com o símbolo de bicicleta pintado no pavimento é a:",
    "imagem": "imagens/ciclofaixa.svg",
    "alternativas": [
      "Faixa de pedestres",
      "Faixa de ultrapassagem",
      "Ciclofaixa, destinada a bicicletas",
      "Área de estacionamento de motos"
    ],
    "correta": 2,
    "explicacao": "O símbolo de bicicleta identifica a ciclofaixa, parte da pista separada por pintura para os ciclistas."
  },
  {
    "id": 184,
    "categoria": "Mecânica",
    "enunciado": "O indicador azul da imagem informa que:",
    "imagem": "imagens/farolAlto.svg",
    "alternativas": [
      "O farol baixo está ligado",
      "O farol de neblina está queimado",
      "O pisca-alerta está ligado",
      "O farol alto está ligado"
    ],
    "correta": 3,
    "explicacao": "A luz azul no painel é o indicador de farol alto. Abaixe o farol ao cruzar ou seguir outro veículo."
  },
  {
    "id": 185,
    "categoria": "Legislação",
    "enunciado": "O farol alto deve ser desligado:",
    "imagem": "imagens/farolAlto.svg",
    "alternativas": [
      "Ao cruzar com outro veículo ou seguir atrás dele",
      "Somente de dia",
      "Nunca, pois ajuda na visibilidade",
      "Apenas em áreas urbanas bem iluminadas"
    ],
    "correta": 0,
    "explicacao": "Art. 40 do CTB: o farol alto ofusca outros condutores."
  },
  {
    "id": 186,
    "categoria": "Mecânica",
    "enunciado": "As setas verdes piscando no painel indicam:",
    "imagem": "imagens/setasLuz.svg",
    "alternativas": [
      "Que o farol alto está ligado",
      "Que os indicadores de direção (setas) ou o pisca-alerta estão acionados",
      "Falha no freio",
      "Falta de combustível"
    ],
    "correta": 1,
    "explicacao": "As setas verdes mostram que o indicador de direção está ligado. Piscando as duas juntas, é o pisca-alerta."
  },
  {
    "id": 187,
    "categoria": "Mecânica",
    "enunciado": "A luz do painel mostrada indica, em geral:",
    "imagem": "imagens/pneuLuz.svg",
    "alternativas": [
      "Falha no motor",
      "Baixo nível de óleo",
      "Problema na pressão dos pneus",
      "Porta mal fechada"
    ],
    "correta": 2,
    "explicacao": "O símbolo de pneu com exclamação avisa que a pressão está fora do indicado em um ou mais pneus."
  },
  {
    "id": 188,
    "categoria": "Mecânica",
    "enunciado": "Se a luz de pressão dos pneus acender, o condutor deve:",
    "imagem": "imagens/pneuLuz.svg",
    "alternativas": [
      "Ignorar até a próxima revisão",
      "Aumentar a velocidade para esquentar os pneus",
      "Esvaziar um pouco todos os pneus",
      "Verificar e calibrar os pneus conforme o manual do veículo"
    ],
    "correta": 3,
    "explicacao": "Calibre com os pneus frios, na pressão indicada pelo fabricante. Se a luz voltar, procure um possível furo."
  },
  {
    "id": 189,
    "categoria": "Sinalização",
    "enunciado": "A placa em formato de escudo com a sigla BR identifica:",
    "imagem": "imagens/brShield.svg",
    "alternativas": [
      "Rodovia federal",
      "Rodovia estadual",
      "Via urbana",
      "Atrativo turístico"
    ],
    "correta": 0,
    "explicacao": "O escudo com a sigla BR é o marcador das rodovias federais."
  },
  {
    "id": 190,
    "categoria": "Sinalização",
    "enunciado": "A placa com o desenho de uma buzina proíbe:",
    "imagem": "imagens/proibBuzina.svg",
    "alternativas": [
      "O trânsito de motocicletas",
      "O uso de buzina ou sinal sonoro",
      "O uso de faróis",
      "A parada para embarque"
    ],
    "correta": 1,
    "explicacao": "A buzina cortada proíbe acionar sinal sonoro, usado por exemplo perto de hospitais (R-20)."
  },
  {
    "id": 191,
    "categoria": "Legislação",
    "enunciado": "Na ausência de sinalização, qual é a velocidade máxima em uma via arterial?",
    "alternativas": [
      "40 km/h",
      "80 km/h",
      "60 km/h",
      "100 km/h"
    ],
    "correta": 2,
    "explicacao": "Art. 61 do CTB."
  },
  {
    "id": 192,
    "categoria": "Legislação",
    "enunciado": "Na ausência de sinalização, qual é a velocidade máxima em uma via de trânsito rápido?",
    "alternativas": [
      "60 km/h",
      "100 km/h",
      "120 km/h",
      "80 km/h"
    ],
    "correta": 3,
    "explicacao": "Art. 61 do CTB."
  },
  {
    "id": 193,
    "categoria": "Legislação",
    "enunciado": "Em rodovia de pista simples, sem sinalização, qual é a velocidade máxima para automóveis?",
    "alternativas": [
      "100 km/h",
      "80 km/h",
      "90 km/h",
      "110 km/h"
    ],
    "correta": 0,
    "explicacao": "Art. 61 do CTB. Confira a regra vigente no seu estado."
  },
  {
    "id": 194,
    "categoria": "Legislação",
    "enunciado": "A idade mínima para a habilitação de condutor de veículo é:",
    "alternativas": [
      "16 anos",
      "18 anos",
      "17 anos",
      "21 anos"
    ],
    "correta": 1,
    "explicacao": "Art. 140 do CTB."
  },
  {
    "id": 195,
    "categoria": "Legislação",
    "enunciado": "A categoria A habilita a conduzir:",
    "alternativas": [
      "Automóveis de até 3.500 kg",
      "Caminhões",
      "Veículo motorizado de duas ou três rodas, com ou sem carro lateral",
      "Ônibus"
    ],
    "correta": 2,
    "explicacao": "Art. 143 do CTB."
  },
  {
    "id": 196,
    "categoria": "Legislação",
    "enunciado": "A categoria C autoriza a conduzir:",
    "alternativas": [
      "Apenas motocicletas",
      "Veículos de passageiros com mais de oito lugares",
      "Apenas veículos de passeio",
      "Veículos de carga com peso bruto total superior a 3.500 kg"
    ],
    "correta": 3,
    "explicacao": "Art. 143 do CTB."
  },
  {
    "id": 197,
    "categoria": "Legislação",
    "enunciado": "A categoria D é exigida para veículos de transporte de passageiros com lotação superior a:",
    "alternativas": [
      "8 lugares, excluído o do motorista",
      "4 lugares",
      "6 lugares",
      "12 lugares"
    ],
    "correta": 0,
    "explicacao": "Art. 143 do CTB."
  },
  {
    "id": 198,
    "categoria": "Legislação",
    "enunciado": "A categoria E é exigida para conduzir:",
    "alternativas": [
      "Motonetas",
      "Combinações de veículos em que a unidade acoplada tenha 6.000 kg ou mais de peso bruto total",
      "Veículos de passeio com reboque leve",
      "Bicicletas elétricas"
    ],
    "correta": 1,
    "explicacao": "Art. 143 do CTB."
  },
  {
    "id": 199,
    "categoria": "Legislação",
    "enunciado": "Para obter a primeira habilitação, o candidato deve ser aprovado em exames de:",
    "alternativas": [
      "Apenas prova prática",
      "Apenas aptidão física",
      "Aptidão física e mental, avaliação psicológica, prova teórica e prova prática",
      "Somente prova teórica"
    ],
    "correta": 2,
    "explicacao": "Art. 147 do CTB. Confira eventuais mudanças recentes no processo do seu estado."
  },
  {
    "id": 200,
    "categoria": "Legislação",
    "enunciado": "O condutor que não cometeu nenhuma infração gravíssima tem o direito de dirigir suspenso ao atingir quantos pontos em 12 meses?",
    "alternativas": [
      "10 pontos",
      "20 pontos",
      "30 pontos",
      "40 pontos"
    ],
    "correta": 3,
    "explicacao": "Art. 261 do CTB (Lei 14.071/2020): 20 pontos com duas ou mais gravíssimas, 30 com uma, 40 sem nenhuma. Confira a regra vigente."
  },
  {
    "id": 201,
    "categoria": "Legislação",
    "enunciado": "O condutor que se recusa a fazer o teste do etilômetro (bafômetro) sujeita-se:",
    "alternativas": [
      "Às mesmas penalidades de quem dirige sob efeito de álcool",
      "Apenas a uma advertência",
      "A uma multa leve",
      "A nenhuma penalidade, pois ninguém é obrigado a produzir provas contra si"
    ],
    "correta": 0,
    "explicacao": "Art. 165-A do CTB."
  },
  {
    "id": 202,
    "categoria": "Legislação",
    "enunciado": "Transitar até 20% acima da velocidade máxima permitida é infração:",
    "alternativas": [
      "Leve",
      "Média",
      "Grave",
      "Gravíssima"
    ],
    "correta": 1,
    "explicacao": "Art. 218 do CTB."
  },
  {
    "id": 203,
    "categoria": "Legislação",
    "enunciado": "Transitar acima da velocidade máxima em mais de 20% até 50% é infração:",
    "alternativas": [
      "Leve",
      "Média",
      "Grave",
      "Gravíssima"
    ],
    "correta": 2,
    "explicacao": "Art. 218 do CTB."
  },
  {
    "id": 204,
    "categoria": "Legislação",
    "enunciado": "Transitar em velocidade superior à máxima permitida em mais de 50% sujeita o condutor a:",
    "alternativas": [
      "Apenas advertência por escrito",
      "Multa leve",
      "Somente perda de 3 pontos",
      "Infração gravíssima, com multa multiplicada por três e suspensão do direito de dirigir"
    ],
    "correta": 3,
    "explicacao": "Art. 218, III, do CTB."
  },
  {
    "id": 205,
    "categoria": "Legislação",
    "enunciado": "É proibido estacionar nas esquinas e a menos de quantos metros do bordo do alinhamento da via transversal?",
    "alternativas": [
      "5 metros",
      "2 metros",
      "10 metros",
      "15 metros"
    ],
    "correta": 0,
    "explicacao": "Art. 181 do CTB."
  },
  {
    "id": 206,
    "categoria": "Legislação",
    "enunciado": "A imobilização do veículo pelo tempo estritamente necessário para embarque ou desembarque de passageiros chama-se:",
    "alternativas": [
      "Estacionamento",
      "Parada",
      "Retenção",
      "Ultrapassagem"
    ],
    "correta": 1,
    "explicacao": "Definição do Anexo I do CTB."
  },
  {
    "id": 207,
    "categoria": "Legislação",
    "enunciado": "Segundo o CTB, a superfície por onde transitam veículos, pessoas e animais é chamada de:",
    "alternativas": [
      "Pista",
      "Calçada",
      "Via",
      "Canteiro"
    ],
    "correta": 2,
    "explicacao": "Anexo I do CTB."
  },
  {
    "id": 208,
    "categoria": "Legislação",
    "enunciado": "A parte da via normalmente utilizada para a circulação de veículos é a:",
    "alternativas": [
      "Calçada",
      "Ilha",
      "Canteiro central",
      "Pista"
    ],
    "correta": 3,
    "explicacao": "Anexo I do CTB."
  },
  {
    "id": 209,
    "categoria": "Legislação",
    "enunciado": "A parte da via destinada à circulação de pedestres é a:",
    "alternativas": [
      "Calçada",
      "Pista",
      "Ciclovia",
      "Canteiro central"
    ],
    "correta": 0,
    "explicacao": "Anexo I do CTB."
  },
  {
    "id": 210,
    "categoria": "Legislação",
    "enunciado": "Uma característica da via de trânsito rápido é:",
    "alternativas": [
      "Ter semáforos a cada quarteirão",
      "Não possuir travessia de pedestres em nível",
      "Dar acesso direto aos lotes lindeiros",
      "Ter cruzamentos em nível sem controle"
    ],
    "correta": 1,
    "explicacao": "Anexo I do CTB."
  },
  {
    "id": 211,
    "categoria": "Legislação",
    "enunciado": "A ultrapassagem pela direita só é permitida quando:",
    "alternativas": [
      "O veículo da frente estiver lento",
      "O condutor estiver com pressa",
      "O veículo da frente indicar que vai virar à esquerda",
      "O acostamento estiver livre"
    ],
    "correta": 2,
    "explicacao": "Art. 29 do CTB."
  },
  {
    "id": 212,
    "categoria": "Legislação",
    "enunciado": "Nas rodovias de pista simples, o farol baixo deve permanecer aceso:",
    "alternativas": [
      "Somente à noite",
      "Apenas na chuva",
      "Apenas em túneis",
      "Também durante o dia"
    ],
    "correta": 3,
    "explicacao": "Art. 40 do CTB."
  },
  {
    "id": 213,
    "categoria": "Legislação",
    "enunciado": "Ao cruzar com outro veículo à noite, o condutor deve:",
    "alternativas": [
      "Usar o farol baixo",
      "Manter o farol alto",
      "Apagar todos os faróis",
      "Piscar o farol alto repetidamente"
    ],
    "correta": 0,
    "explicacao": "Art. 40 do CTB."
  },
  {
    "id": 214,
    "categoria": "Legislação",
    "enunciado": "Ao ultrapassar uma bicicleta, o condutor deve guardar distância lateral mínima de:",
    "alternativas": [
      "50 centímetros",
      "1,5 metro",
      "1 metro",
      "3 metros"
    ],
    "correta": 1,
    "explicacao": "Art. 201 do CTB."
  },
  {
    "id": 215,
    "categoria": "Legislação",
    "enunciado": "O prazo para o novo proprietário de um veículo providenciar a emissão do novo certificado de registro é de:",
    "alternativas": [
      "10 dias",
      "60 dias",
      "30 dias",
      "90 dias"
    ],
    "correta": 2,
    "explicacao": "Art. 123 do CTB."
  },
  {
    "id": 216,
    "categoria": "Legislação",
    "enunciado": "O documento que comprova a propriedade do veículo é o:",
    "alternativas": [
      "CRLV (licenciamento)",
      "IPVA",
      "Manual do proprietário",
      "CRV (Certificado de Registro de Veículo)"
    ],
    "correta": 3,
    "explicacao": "O CRV é o documento de registro, ligado à propriedade e usado na transferência. O CRLV comprova o licenciamento anual."
  },
  {
    "id": 217,
    "categoria": "Legislação",
    "enunciado": "O condutor envolvido em acidente com vítima que deixa de prestar socorro comete:",
    "alternativas": [
      "Infração gravíssima e pode responder por crime de omissão de socorro",
      "Apenas infração leve",
      "Nenhuma infração, se não for o culpado",
      "Infração média"
    ],
    "correta": 0,
    "explicacao": "Arts. 176 e 304 do CTB."
  },
  {
    "id": 218,
    "categoria": "Legislação",
    "enunciado": "Dirigir com a CNH suspensa é infração:",
    "alternativas": [
      "Leve",
      "Gravíssima, com multa multiplicada por três",
      "Média",
      "Grave"
    ],
    "correta": 1,
    "explicacao": "Art. 162 do CTB."
  },
  {
    "id": 219,
    "categoria": "Legislação",
    "enunciado": "Dirigir com a CNH vencida há mais de 30 dias é infração:",
    "alternativas": [
      "Leve",
      "Média",
      "Gravíssima",
      "Grave"
    ],
    "correta": 2,
    "explicacao": "Art. 162 do CTB."
  },
  {
    "id": 220,
    "categoria": "Legislação",
    "enunciado": "Ao ingressar numa via vindo de uma garagem ou de um posto de combustível, o condutor deve:",
    "alternativas": [
      "Entrar rapidamente, buzinando",
      "Ter preferência por estar saindo de propriedade privada",
      "Ter preferência sobre os pedestres da calçada",
      "Dar preferência aos pedestres e aos veículos que já circulam pela via"
    ],
    "correta": 3,
    "explicacao": "Art. 36 do CTB."
  },
  {
    "id": 221,
    "categoria": "Legislação",
    "enunciado": "A marcha à ré em via pública deve ser feita:",
    "alternativas": [
      "Pelo menor espaço necessário e sem atrapalhar o trânsito",
      "Por quarteirões inteiros, se necessário",
      "Sempre em alta velocidade",
      "Somente à noite"
    ],
    "correta": 0,
    "explicacao": "Art. 194 do CTB."
  },
  {
    "id": 222,
    "categoria": "Legislação",
    "enunciado": "Ao se aproximar de qualquer tipo de cruzamento, o condutor deve:",
    "alternativas": [
      "Acelerar para atravessar logo",
      "Demonstrar prudência especial e transitar em velocidade moderada",
      "Buzinar continuamente",
      "Parar sempre, mesmo tendo preferência"
    ],
    "correta": 1,
    "explicacao": "Art. 44 do CTB."
  },
  {
    "id": 223,
    "categoria": "Legislação",
    "enunciado": "Uma infração gravíssima soma quantos pontos na CNH?",
    "alternativas": [
      "3 pontos",
      "4 pontos",
      "7 pontos",
      "5 pontos"
    ],
    "correta": 2,
    "explicacao": "Art. 259 do CTB."
  },
  {
    "id": 224,
    "categoria": "Legislação",
    "enunciado": "Uma infração de natureza média soma quantos pontos na CNH?",
    "alternativas": [
      "3 pontos",
      "5 pontos",
      "7 pontos",
      "4 pontos"
    ],
    "correta": 3,
    "explicacao": "Art. 259 do CTB."
  },
  {
    "id": 225,
    "categoria": "Legislação",
    "enunciado": "O Código de Trânsito Brasileiro foi instituído pela Lei nº:",
    "alternativas": [
      "9.503, de 1997",
      "8.112, de 1990",
      "10.406, de 2002",
      "12.965, de 2014"
    ],
    "correta": 0,
    "explicacao": "O CTB é a Lei nº 9.503, de 23 de setembro de 1997, em vigor desde 1998 e alterada várias vezes desde então."
  },
  {
    "id": 226,
    "categoria": "Legislação",
    "enunciado": "O órgão máximo normativo e consultivo do Sistema Nacional de Trânsito é o:",
    "alternativas": [
      "Detran estadual",
      "Contran",
      "Guarda municipal",
      "Corpo de Bombeiros"
    ],
    "correta": 1,
    "explicacao": "Art. 10 do CTB."
  },
  {
    "id": 227,
    "categoria": "Legislação",
    "enunciado": "Compete à Polícia Rodoviária Federal, no trânsito:",
    "alternativas": [
      "Administrar as vias municipais",
      "Emitir a CNH",
      "Realizar o patrulhamento e a fiscalização das rodovias federais",
      "Aplicar as provas teóricas"
    ],
    "correta": 2,
    "explicacao": "Art. 20 do CTB."
  },
  {
    "id": 228,
    "categoria": "Legislação",
    "enunciado": "Entre as atribuições dos Detrans estão:",
    "alternativas": [
      "Policiar as rodovias federais",
      "Fiscalizar as ferrovias",
      "Elaborar as leis federais de trânsito",
      "Registrar veículos, licenciá-los e habilitar condutores"
    ],
    "correta": 3,
    "explicacao": "Art. 22 do CTB."
  },
  {
    "id": 229,
    "categoria": "Legislação",
    "enunciado": "Onde não houver faixa de pedestres, a travessia deve ser feita:",
    "alternativas": [
      "Perpendicularmente ao eixo da via, com atenção aos veículos",
      "Em diagonal, para encurtar o caminho",
      "Correndo, sem olhar",
      "No local mais movimentado"
    ],
    "correta": 0,
    "explicacao": "Art. 69 do CTB."
  },
  {
    "id": 230,
    "categoria": "Legislação",
    "enunciado": "Circular com o licenciamento anual vencido sujeita o condutor a:",
    "alternativas": [
      "Apenas orientação verbal",
      "Multa, sendo o veículo retido até a regularização",
      "Nada, se o IPVA estiver em dia",
      "Somente perda de pontos leves"
    ],
    "correta": 1,
    "explicacao": "Art. 230, V, do CTB: conduzir veículo não licenciado é infração gravíssima, com multa e medida administrativa sobre o veículo até a regularização."
  },
  {
    "id": 231,
    "categoria": "Direção defensiva",
    "enunciado": "Em estrada de terra ou com cascalho, o condutor deve:",
    "alternativas": [
      "Aumentar a velocidade para não afundar",
      "Frear forte nas curvas",
      "Reduzir a velocidade e evitar freadas e curvas bruscas",
      "Dirigir sempre no acostamento"
    ],
    "correta": 2,
    "explicacao": "Em piso solto a aderência é baixa. Velocidade reduzida e comandos suaves evitam derrapagens."
  },
  {
    "id": 232,
    "categoria": "Direção defensiva",
    "enunciado": "Quanto maior a velocidade do veículo, maior será:",
    "alternativas": [
      "A aderência dos pneus",
      "A visão periférica do condutor",
      "A estabilidade na curva",
      "A distância necessária para a frenagem"
    ],
    "correta": 3,
    "explicacao": "A distância de frenagem cresce muito com a velocidade: dobrando a velocidade, ela fica cerca de quatro vezes maior."
  },
  {
    "id": 233,
    "categoria": "Direção defensiva",
    "enunciado": "O consumo de álcool, o uso de certos remédios e o cansaço aumentam:",
    "alternativas": [
      "O tempo de reação do condutor",
      "A capacidade de concentração",
      "A visão noturna",
      "A distância de segurança natural"
    ],
    "correta": 0,
    "explicacao": "Álcool, certos remédios e cansaço deixam o cérebro mais lento, e o veículo percorre mais metros antes de o condutor reagir."
  },
  {
    "id": 234,
    "categoria": "Direção defensiva",
    "enunciado": "Em veículo com ABS, numa frenagem de emergência, o condutor deve:",
    "alternativas": [
      "Bombear o pedal várias vezes",
      "Pisar firme no pedal de freio e mantê-lo pressionado",
      "Soltar o pedal ao sentir vibração",
      "Puxar o freio de mão"
    ],
    "correta": 1,
    "explicacao": "Com ABS, pise firme e mantenha: o próprio sistema impede o travamento. Bombear o pedal atrapalha."
  },
  {
    "id": 235,
    "categoria": "Direção defensiva",
    "enunciado": "Em caso de estouro de pneu, o condutor deve:",
    "alternativas": [
      "Frear bruscamente",
      "Girar o volante para o lado do pneu estourado",
      "Segurar firme o volante, tirar o pé do acelerador e frear com suavidade",
      "Acelerar para manter a direção"
    ],
    "correta": 2,
    "explicacao": "Frear ou virar bruscamente pode fazer perder o controle. Mantenha a direção e deixe o veículo perder velocidade."
  },
  {
    "id": 236,
    "categoria": "Direção defensiva",
    "enunciado": "Se os freios falharem, uma atitude correta é:",
    "alternativas": [
      "Desligar o motor e retirar a chave",
      "Engrenar a marcha à ré em movimento",
      "Soltar o volante",
      "Reduzir as marchas para usar o freio motor e acionar o pisca-alerta"
    ],
    "correta": 3,
    "explicacao": "Reduzindo as marchas, o motor ajuda a frear, e o pisca-alerta avisa os demais. Desligar o motor deixa a direção pesada."
  },
  {
    "id": 237,
    "categoria": "Direção defensiva",
    "enunciado": "Ao ser ofuscado pelo farol alto de outro veículo, deve-se:",
    "alternativas": [
      "Desviar o olhar para a margem direita da pista e reduzir a velocidade",
      "Olhar fixamente para a luz",
      "Acender o farol alto também",
      "Acelerar para passar logo"
    ],
    "correta": 0,
    "explicacao": "Olhar para a margem direita mantém a referência da pista sem encarar a luz."
  },
  {
    "id": 238,
    "categoria": "Direção defensiva",
    "enunciado": "Ao sentir sono ao volante, o correto é:",
    "alternativas": [
      "Abrir o vidro e continuar",
      "Parar em local seguro e descansar",
      "Aumentar o volume do rádio",
      "Tomar café e seguir sem parar"
    ],
    "correta": 1,
    "explicacao": "Só o descanso resolve o sono. Café, vento e som alto dão um alerta passageiro e enganoso."
  },
  {
    "id": 239,
    "categoria": "Direção defensiva",
    "enunciado": "O uso de medicamentos que causam sonolência por quem vai dirigir:",
    "alternativas": [
      "Não interfere na direção",
      "Melhora os reflexos",
      "Pode comprometer a segurança e exige cautela ou abstenção de dirigir",
      "É recomendado antes de viagens longas"
    ],
    "correta": 2,
    "explicacao": "Muitos remédios causam sono e reflexos lentos. Leia a bula e consulte um médico antes de dirigir."
  },
  {
    "id": 240,
    "categoria": "Direção defensiva",
    "enunciado": "Antes de iniciar a viagem, os retrovisores devem ser:",
    "alternativas": [
      "Ajustados somente em caso de chuva",
      "Mantidos como estavam, sem conferir",
      "Voltados para o interior do veículo",
      "Ajustados para dar boa visão da parte traseira e das laterais"
    ],
    "correta": 3,
    "explicacao": "Espelhos bem ajustados reduzem os pontos cegos. O ajuste deve ser feito antes de colocar o veículo em movimento."
  },
  {
    "id": 241,
    "categoria": "Direção defensiva",
    "enunciado": "A posição correta das mãos no volante é:",
    "alternativas": [
      "Nas laterais, aproximadamente nas posições de 9 e 15 horas",
      "Apenas uma mão na parte superior",
      "Na parte de baixo do aro",
      "Com os braços totalmente esticados"
    ],
    "correta": 0,
    "explicacao": "Com as mãos em 9 e 15 horas há mais controle e rapidez nas manobras, e o airbag pode abrir sem atingir os braços."
  },
  {
    "id": 242,
    "categoria": "Direção defensiva",
    "enunciado": "Antes de ultrapassar, o condutor deve:",
    "alternativas": [
      "Buzinar e acelerar sem olhar",
      "Verificar se há espaço livre à frente, sinalizar e olhar os retrovisores",
      "Apenas piscar o farol",
      "Ultrapassar em curvas para ganhar tempo"
    ],
    "correta": 1,
    "explicacao": "A ultrapassagem só é segura com visibilidade, espaço suficiente, sinalização e conferência de que ninguém já está ultrapassando você."
  },
  {
    "id": 243,
    "categoria": "Direção defensiva",
    "enunciado": "Mesmo tendo a preferência no cruzamento, o condutor deve:",
    "alternativas": [
      "Passar sem diminuir a velocidade",
      "Fechar os olhos para não se distrair",
      "Observar os dois lados antes de atravessar",
      "Buzinar e acelerar sempre"
    ],
    "correta": 2,
    "explicacao": "A preferência não impede o erro do outro. Conferir os dois lados evita colisões."
  },
  {
    "id": 244,
    "categoria": "Direção defensiva",
    "enunciado": "A principal causa dos acidentes de trânsito é:",
    "alternativas": [
      "Defeitos de fábrica apenas",
      "A falta de placas",
      "Fenômenos naturais",
      "O fator humano (falha do condutor)"
    ],
    "correta": 3,
    "explicacao": "A maioria dos acidentes envolve falhas humanas, como excesso de velocidade, distração, álcool e imprudência."
  },
  {
    "id": 245,
    "categoria": "Direção defensiva",
    "enunciado": "Dispositivo de segurança passiva é aquele que:",
    "alternativas": [
      "Reduz a gravidade das lesões em caso de acidente, como o cinto de segurança",
      "Evita que o acidente aconteça, como os freios",
      "Aumenta a potência do motor",
      "Melhora o consumo de combustível"
    ],
    "correta": 0,
    "explicacao": "Segurança passiva atua durante a colisão, para proteger os ocupantes: cinto, airbag e encosto de cabeça."
  },
  {
    "id": 246,
    "categoria": "Direção defensiva",
    "enunciado": "Dispositivo de segurança ativa é aquele que:",
    "alternativas": [
      "Reduz lesões após a colisão, como o cinto",
      "Ajuda a evitar o acidente, como freios, direção e pneus em bom estado",
      "Apenas indica a velocidade",
      "Serve só para o conforto"
    ],
    "correta": 1,
    "explicacao": "Segurança ativa atua antes, para que o acidente não ocorra: freios, direção, pneus e iluminação."
  },
  {
    "id": 247,
    "categoria": "Direção defensiva",
    "enunciado": "Ao dirigir atrás de caminhões, deve-se:",
    "alternativas": [
      "Colar na traseira para pegar vácuo",
      "Ficar sempre no ponto cego",
      "Manter distância maior, pois eles demoram mais para frear e têm grandes pontos cegos",
      "Frear só quando ele frear"
    ],
    "correta": 2,
    "explicacao": "Caminhões são pesados, demoram a parar e tampam a visão. Se você não vê os espelhos do caminhão, o motorista não vê você."
  },
  {
    "id": 248,
    "categoria": "Direção defensiva",
    "enunciado": "Ao estacionar em rua com declive (descida), as rodas dianteiras devem ficar:",
    "alternativas": [
      "Voltadas para o centro da rua",
      "Retas, sem marcha engrenada",
      "Voltadas para fora, sem freio de mão",
      "Voltadas para o meio-fio"
    ],
    "correta": 3,
    "explicacao": "Se o veículo se mover, o meio-fio segura as rodas. Use também o freio de estacionamento e a marcha engrenada."
  },
  {
    "id": 249,
    "categoria": "Direção defensiva",
    "enunciado": "Antes de abrir a porta do veículo estacionado, é importante:",
    "alternativas": [
      "Verificar se vem algum veículo, ciclista ou pedestre",
      "Abrir rapidamente para ganhar tempo",
      "Apenas buzinar",
      "Esperar sempre o veículo de trás passar"
    ],
    "correta": 0,
    "explicacao": "A porta aberta de repente pode derrubar um ciclista ou motociclista. Art. 49 do CTB: só abra sem criar perigo."
  },
  {
    "id": 250,
    "categoria": "Direção defensiva",
    "enunciado": "Em caso de vento lateral forte, o condutor deve:",
    "alternativas": [
      "Acelerar para vencer o vento",
      "Reduzir a velocidade e segurar o volante com firmeza",
      "Soltar o volante para o carro se ajustar",
      "Frear bruscamente"
    ],
    "correta": 1,
    "explicacao": "Em menor velocidade e com o volante firme, é mais fácil corrigir o desvio causado pelo vento."
  },
  {
    "id": 251,
    "categoria": "Direção defensiva",
    "enunciado": "Sob chuva forte e pouca visibilidade, o condutor deve:",
    "alternativas": [
      "Manter a velocidade normal",
      "Usar o farol alto",
      "Reduzir a velocidade, acender o farol baixo e, se preciso, parar em local seguro",
      "Seguir de perto o veículo da frente"
    ],
    "correta": 2,
    "explicacao": "Ir devagar e com farol baixo melhora o controle e a visibilidade. Se não der para ver, pare fora da pista, em local seguro."
  },
  {
    "id": 252,
    "categoria": "Direção defensiva",
    "enunciado": "Dirigir com excesso de confiança pode levar o condutor a:",
    "alternativas": [
      "Melhorar a atenção",
      "Reduzir o tempo de reação",
      "Dirigir com mais segurança",
      "Subestimar riscos e cometer imprudências"
    ],
    "correta": 3,
    "explicacao": "Quem se acha infalível tende a relaxar, correr e ignorar perigos."
  },
  {
    "id": 253,
    "categoria": "Direção defensiva",
    "enunciado": "Ao parar em uma fila de trânsito, uma atitude defensiva é:",
    "alternativas": [
      "Deixar espaço para manobrar, vendo os pneus do veículo da frente tocando o asfalto",
      "Colar no veículo da frente",
      "Desligar todas as luzes",
      "Soltar o freio sempre"
    ],
    "correta": 0,
    "explicacao": "Ver os pneus do veículo da frente garante espaço para desviar se ele enguiçar e reduz o risco de engavetamento."
  },
  {
    "id": 254,
    "categoria": "Direção defensiva",
    "enunciado": "Ao parar em subida, para evitar que o veículo desça, o condutor deve:",
    "alternativas": [
      "Deixar o veículo em ponto morto",
      "Usar o freio de estacionamento ou o pedal de freio e partir com cuidado",
      "Desligar o motor e soltar os freios",
      "Acelerar a fundo antes de soltar a embreagem"
    ],
    "correta": 1,
    "explicacao": "O freio segura o veículo enquanto a embreagem é solta aos poucos, evitando que ele recue e bata em quem está atrás."
  },
  {
    "id": 255,
    "categoria": "Direção defensiva",
    "enunciado": "Em vias com muitas crianças, como perto de parques, recomenda-se:",
    "alternativas": [
      "Buzinar para que saiam da frente",
      "Manter a velocidade",
      "Reduzir a velocidade, pois elas podem surgir inesperadamente",
      "Usar o farol alto"
    ],
    "correta": 2,
    "explicacao": "Crianças podem correr para a rua sem olhar. Velocidade baixa permite parar a tempo."
  },
  {
    "id": 256,
    "categoria": "Primeiros socorros",
    "enunciado": "A frequência recomendada das compressões torácicas na reanimação de um adulto é de:",
    "alternativas": [
      "30 a 40 por minuto",
      "60 por minuto",
      "Mais de 200 por minuto",
      "100 a 120 por minuto"
    ],
    "correta": 3,
    "explicacao": "As diretrizes de reanimação indicam de 100 a 120 compressões por minuto para manter a circulação."
  },
  {
    "id": 257,
    "categoria": "Primeiros socorros",
    "enunciado": "Na reanimação de um adulto, as compressões devem ser feitas:",
    "alternativas": [
      "No centro do tórax, com as mãos sobrepostas e os braços esticados",
      "No abdome",
      "No pescoço",
      "Na lateral das costelas, com um dedo"
    ],
    "correta": 0,
    "explicacao": "No centro do tórax, sobre o esterno, e com os braços esticados, o peso do corpo comprime o coração de forma eficaz."
  },
  {
    "id": 258,
    "categoria": "Primeiros socorros",
    "enunciado": "A pele pálida, fria e úmida, com pulso fraco e rápido, sugere:",
    "alternativas": [
      "Insolação",
      "Estado de choque",
      "Intoxicação alimentar",
      "Estado normal após um acidente"
    ],
    "correta": 1,
    "explicacao": "Palidez, pele fria e úmida e pulso fraco e rápido mostram que o sangue não está circulando bem: é o estado de choque."
  },
  {
    "id": 259,
    "categoria": "Primeiros socorros",
    "enunciado": "A posição lateral de segurança é indicada para vítima:",
    "alternativas": [
      "Com fratura na coluna",
      "Consciente e andando",
      "Inconsciente que respira, sem suspeita de lesão na coluna",
      "Que não respira"
    ],
    "correta": 2,
    "explicacao": "De lado, a língua não obstrui a garganta e o vômito escorre. Não se usa quando há suspeita de lesão na coluna."
  },
  {
    "id": 260,
    "categoria": "Primeiros socorros",
    "enunciado": "Diante de uma pessoa em convulsão, deve-se:",
    "alternativas": [
      "Segurar com força seus braços e pernas",
      "Colocar uma colher na boca",
      "Jogar água no rosto",
      "Proteger a cabeça e afastar objetos, sem colocar nada na boca"
    ],
    "correta": 3,
    "explicacao": "Proteger a cabeça evita ferimentos. Segurar à força pode lesionar, e objetos na boca podem quebrar dentes ou obstruir a respiração."
  },
  {
    "id": 261,
    "categoria": "Primeiros socorros",
    "enunciado": "A manobra usada em caso de engasgo com obstrução total das vias aéreas é a de:",
    "alternativas": [
      "Heimlich",
      "Valsalva",
      "Trendelenburg",
      "Rautek"
    ],
    "correta": 0,
    "explicacao": "A manobra de Heimlich faz compressões no abdome para expulsar o objeto das vias aéreas."
  },
  {
    "id": 262,
    "categoria": "Primeiros socorros",
    "enunciado": "Em caso de fratura exposta, deve-se:",
    "alternativas": [
      "Empurrar o osso para dentro",
      "Cobrir a lesão com pano limpo, sem tentar recolocar o osso",
      "Lavar com álcool e massagear",
      "Fazer a vítima andar"
    ],
    "correta": 1,
    "explicacao": "Cobrir protege contra infecção. Empurrar o osso pode causar mais lesões em vasos, nervos e tecidos."
  },
  {
    "id": 263,
    "categoria": "Primeiros socorros",
    "enunciado": "Ao imobilizar um membro fraturado, devem ser imobilizadas:",
    "alternativas": [
      "Somente o local da fratura",
      "Apenas a articulação abaixo",
      "As articulações acima e abaixo da fratura",
      "Nenhuma articulação"
    ],
    "correta": 2,
    "explicacao": "Imobilizando as articulações acima e abaixo, o osso quebrado não se move."
  },
  {
    "id": 264,
    "categoria": "Primeiros socorros",
    "enunciado": "Em caso de desmaio, uma conduta adequada é:",
    "alternativas": [
      "Sentá-la rapidamente",
      "Dar bebidas",
      "Fazê-la caminhar",
      "Deitar a vítima, elevar as pernas e mantê-la em local arejado"
    ],
    "correta": 3,
    "explicacao": "Deitada com as pernas elevadas, a pessoa recebe mais sangue no cérebro e se recupera. O ar fresco ajuda."
  },
  {
    "id": 265,
    "categoria": "Primeiros socorros",
    "enunciado": "Se houver um objeto encravado no corpo da vítima, deve-se:",
    "alternativas": [
      "Não retirar o objeto e imobilizá-lo, aguardando o socorro",
      "Puxar o objeto rapidamente",
      "Girar o objeto para soltá-lo",
      "Pressionar o objeto para dentro"
    ],
    "correta": 0,
    "explicacao": "O objeto pode estar contendo o sangramento. Retirá-lo pode agravar a hemorragia e a lesão."
  },
  {
    "id": 266,
    "categoria": "Primeiros socorros",
    "enunciado": "Ao prestar socorro, o socorrista deve:",
    "alternativas": [
      "Dispensar luvas e proteção",
      "Proteger-se, evitando contato direto com sangue e secreções",
      "Tocar os ferimentos com as mãos sujas",
      "Ignorar o risco de contaminação"
    ],
    "correta": 1,
    "explicacao": "Sangue e secreções podem transmitir doenças. Use luvas ou outra barreira de proteção."
  },
  {
    "id": 267,
    "categoria": "Primeiros socorros",
    "enunciado": "Para acionar a Polícia Rodoviária Federal, o telefone é:",
    "alternativas": [
      "190",
      "192",
      "191",
      "193"
    ],
    "correta": 2,
    "explicacao": "191 é o telefone de emergência da Polícia Rodoviária Federal, para as rodovias federais."
  },
  {
    "id": 268,
    "categoria": "Primeiros socorros",
    "enunciado": "O número 190 corresponde a:",
    "alternativas": [
      "SAMU",
      "Corpo de Bombeiros",
      "Defesa Civil",
      "Polícia Militar"
    ],
    "correta": 3,
    "explicacao": "190 é o número de emergência da Polícia Militar."
  },
  {
    "id": 269,
    "categoria": "Primeiros socorros",
    "enunciado": "Ao pedir socorro, o solicitante deve informar:",
    "alternativas": [
      "O local exato, o número de vítimas e o estado delas",
      "Apenas o próprio nome",
      "Somente a marca do veículo",
      "Nada, deixando o atendente adivinhar"
    ],
    "correta": 0,
    "explicacao": "Com o local e a situação das vítimas, o atendente envia os recursos certos e mais rápido."
  },
  {
    "id": 270,
    "categoria": "Primeiros socorros",
    "enunciado": "Para verificar se a vítima está consciente, deve-se:",
    "alternativas": [
      "Sacudi-la com força",
      "Chamá-la em voz alta e tocar nos ombros",
      "Jogar água em seu rosto",
      "Levantar seus braços"
    ],
    "correta": 1,
    "explicacao": "Chamar e tocar nos ombros testa a resposta sem movimentar a cabeça e a coluna."
  },
  {
    "id": 271,
    "categoria": "Primeiros socorros",
    "enunciado": "Em caso de corpo estranho no olho, deve-se:",
    "alternativas": [
      "Esfregar com força",
      "Usar uma pinça",
      "Evitar esfregar e lavar com água limpa em abundância",
      "Aplicar gotas de limão"
    ],
    "correta": 2,
    "explicacao": "A água remove o corpo estranho sem arranhar. Esfregar ou usar pinça pode ferir a córnea."
  },
  {
    "id": 272,
    "categoria": "Primeiros socorros",
    "enunciado": "A técnica de Rautek é utilizada para:",
    "alternativas": [
      "Reanimar a vítima",
      "Conter hemorragias",
      "Tratar queimaduras",
      "Retirar a vítima de dentro de um veículo com o mínimo de movimento da coluna"
    ],
    "correta": 3,
    "explicacao": "A chave de Rautek apoia a cabeça e o tronco para retirar a vítima quando há perigo imediato, como fogo."
  },
  {
    "id": 273,
    "categoria": "Primeiros socorros",
    "enunciado": "Se a vítima deitada vomitar, deve-se:",
    "alternativas": [
      "Virar a cabeça (ou o corpo) de lado para evitar a aspiração do vômito",
      "Manter a cabeça reta",
      "Dar água imediatamente",
      "Levantar a vítima pelos braços"
    ],
    "correta": 0,
    "explicacao": "De lado, o vômito sai pela boca em vez de ir para os pulmões. Havendo suspeita de lesão na coluna, vire o corpo em bloco."
  },
  {
    "id": 274,
    "categoria": "Primeiros socorros",
    "enunciado": "Em vítima com hemorragia grave, o socorrista deve também:",
    "alternativas": [
      "Oferecer bebida alcoólica",
      "Mantê-la aquecida e deitada até a chegada do socorro",
      "Mantê-la em pé",
      "Fazê-la caminhar"
    ],
    "correta": 1,
    "explicacao": "A perda de sangue pode levar ao choque. Deitar e aquecer ajuda a preservar a circulação e a temperatura."
  },
  {
    "id": 275,
    "categoria": "Primeiros socorros",
    "enunciado": "Em acidente com fios elétricos caídos sobre o veículo, o correto é:",
    "alternativas": [
      "Tocar nos fios para afastá-los",
      "Retirar as vítimas imediatamente",
      "Manter distância, orientar quem está no carro a esperar e acionar a concessionária e o socorro",
      "Jogar água nos fios"
    ],
    "correta": 2,
    "explicacao": "O veículo e o solo ao redor podem estar energizados. Só a concessionária ou os bombeiros devem lidar com os fios."
  },
  {
    "id": 276,
    "categoria": "Mecânica",
    "enunciado": "O fluido de freio tem a função de:",
    "alternativas": [
      "Lubrificar o motor",
      "Resfriar o radiador",
      "Limpar o para-brisa",
      "Transmitir a pressão do pedal às rodas"
    ],
    "correta": 3,
    "explicacao": "O fluido leva a força do pedal, por pressão hidráulica, até os freios das rodas."
  },
  {
    "id": 277,
    "categoria": "Mecânica",
    "enunciado": "O desgaste excessivo das pastilhas de freio pode causar:",
    "alternativas": [
      "Ruídos e perda de eficiência na frenagem",
      "Aumento da potência do motor",
      "Redução do consumo",
      "Melhora da estabilidade"
    ],
    "correta": 0,
    "explicacao": "Pastilhas gastas fazem barulho, aumentam a distância de parada e podem danificar os discos."
  },
  {
    "id": 278,
    "categoria": "Mecânica",
    "enunciado": "O filtro de combustível serve para:",
    "alternativas": [
      "Filtrar o ar do motor",
      "Reter impurezas do combustível antes de chegar ao motor",
      "Reter impurezas do óleo",
      "Reduzir o ruído do escapamento"
    ],
    "correta": 1,
    "explicacao": "Ele segura sujeiras do combustível para não entupir bicos injetores nem prejudicar o motor."
  },
  {
    "id": 279,
    "categoria": "Mecânica",
    "enunciado": "O filtro de óleo tem a função de:",
    "alternativas": [
      "Filtrar o ar",
      "Filtrar a água do radiador",
      "Reter impurezas do óleo lubrificante",
      "Resfriar o motor"
    ],
    "correta": 2,
    "explicacao": "Ele retira partículas e resíduos do óleo que circula pelo motor, reduzindo o desgaste."
  },
  {
    "id": 280,
    "categoria": "Mecânica",
    "enunciado": "A correia dentada é responsável por:",
    "alternativas": [
      "Acionar o ar-condicionado apenas",
      "Controlar os freios",
      "Carregar a bateria",
      "Sincronizar o funcionamento das partes internas do motor"
    ],
    "correta": 3,
    "explicacao": "A correia dentada mantém o virabrequim e o comando de válvulas em sincronia. Se romper, o motor pode sofrer danos sérios."
  },
  {
    "id": 281,
    "categoria": "Mecânica",
    "enunciado": "A caixa de câmbio tem a função de:",
    "alternativas": [
      "Adequar a força e a rotação do motor às necessidades do veículo",
      "Resfriar o óleo",
      "Gerar energia elétrica",
      "Aumentar a pressão dos pneus"
    ],
    "correta": 0,
    "explicacao": "As marchas combinam força e velocidade: as baixas dão força para arrancar e subir, as altas permitem rodar com menos rotação."
  },
  {
    "id": 282,
    "categoria": "Mecânica",
    "enunciado": "O diferencial permite que:",
    "alternativas": [
      "O motor funcione sem óleo",
      "As rodas de um mesmo eixo girem em velocidades diferentes nas curvas",
      "O veículo ande sem pneus",
      "Os freios nunca travem"
    ],
    "correta": 1,
    "explicacao": "Na curva, a roda de fora percorre um caminho maior. O diferencial permite que ela gire mais rápido que a de dentro."
  },
  {
    "id": 283,
    "categoria": "Mecânica",
    "enunciado": "A direção hidráulica ou elétrica tem como objetivo:",
    "alternativas": [
      "Aumentar a velocidade máxima",
      "Diminuir o consumo de óleo",
      "Reduzir o esforço do condutor ao esterçar o volante",
      "Ajustar a calibragem dos pneus"
    ],
    "correta": 2,
    "explicacao": "A assistência hidráulica ou elétrica deixa o volante mais leve, principalmente em manobras."
  },
  {
    "id": 284,
    "categoria": "Mecânica",
    "enunciado": "O alinhamento e o balanceamento das rodas ajudam a evitar:",
    "alternativas": [
      "Superaquecimento do radiador",
      "Falhas na bateria",
      "Contaminação do óleo",
      "Desgaste irregular dos pneus e vibração no volante"
    ],
    "correta": 3,
    "explicacao": "O alinhamento corrige os ângulos das rodas e o balanceamento distribui o peso, evitando vibração e desgaste desigual."
  },
  {
    "id": 285,
    "categoria": "Mecânica",
    "enunciado": "A profundidade mínima dos sulcos dos pneus, segundo a legislação, é de:",
    "alternativas": [
      "1,6 mm",
      "0,5 mm",
      "3 mm",
      "5 mm"
    ],
    "correta": 0,
    "explicacao": "O mínimo legal é 1,6 mm, indicado pela marca TWI nos sulcos. Abaixo disso o pneu é considerado careca."
  },
  {
    "id": 286,
    "categoria": "Mecânica",
    "enunciado": "O estepe deve:",
    "alternativas": [
      "Ser calibrado só quando for usado",
      "Ser mantido calibrado e em bom estado",
      "Ficar vazio para durar mais",
      "Ser dispensado em viagens curtas"
    ],
    "correta": 1,
    "explicacao": "O estepe só ajuda numa emergência se estiver calibrado e em condições de rodar."
  },
  {
    "id": 287,
    "categoria": "Mecânica",
    "enunciado": "O fusível tem a função de:",
    "alternativas": [
      "Armazenar energia",
      "Aumentar a tensão da bateria",
      "Proteger o circuito elétrico contra sobrecarga",
      "Lubrificar componentes elétricos"
    ],
    "correta": 2,
    "explicacao": "O fusível se rompe quando a corrente passa do limite, evitando danos e incêndio."
  },
  {
    "id": 288,
    "categoria": "Mecânica",
    "enunciado": "As luzes de freio traseiras acendem quando:",
    "alternativas": [
      "O motor é ligado",
      "O farol é aceso",
      "A porta é aberta",
      "O condutor pisa no pedal de freio"
    ],
    "correta": 3,
    "explicacao": "O pedal aciona um interruptor que acende as luzes de freio, avisando quem vem atrás."
  },
  {
    "id": 289,
    "categoria": "Mecânica",
    "enunciado": "As palhetas do limpador de para-brisa desgastadas:",
    "alternativas": [
      "Prejudicam a visibilidade em dias de chuva",
      "Melhoram a aderência",
      "Não interferem na segurança",
      "Aumentam a potência do motor"
    ],
    "correta": 0,
    "explicacao": "Palhetas ressecadas deixam riscos e água no vidro, atrapalhando a visão."
  },
  {
    "id": 290,
    "categoria": "Mecânica",
    "enunciado": "O nível do óleo do motor deve ser conferido:",
    "alternativas": [
      "Com o motor em alta rotação",
      "Com o veículo em local plano, usando a vareta",
      "Só quando a luz de óleo apagar",
      "Com o veículo em uma ladeira"
    ],
    "correta": 1,
    "explicacao": "Em piso plano e, em geral, com o motor desligado há alguns minutos, a vareta mostra o nível real. Siga o manual."
  },
  {
    "id": 291,
    "categoria": "Mecânica",
    "enunciado": "O nível de água do radiador deve ser verificado:",
    "alternativas": [
      "Com o motor muito quente",
      "Com o veículo em movimento",
      "Com o motor frio",
      "Somente depois de ferver"
    ],
    "correta": 2,
    "explicacao": "Abrir o radiador quente pode causar queimaduras."
  },
  {
    "id": 292,
    "categoria": "Mecânica",
    "enunciado": "O freio de estacionamento (freio de mão) tem a função de:",
    "alternativas": [
      "Substituir sempre o freio de serviço",
      "Aumentar a velocidade",
      "Controlar o ABS",
      "Manter o veículo imobilizado quando parado"
    ],
    "correta": 3,
    "explicacao": "Ele trava as rodas, normalmente as traseiras, para o veículo não se mover quando estacionado ou parado em rampa."
  },
  {
    "id": 293,
    "categoria": "Mecânica",
    "enunciado": "O sistema de suspensão do veículo é formado, entre outros componentes, por:",
    "alternativas": [
      "Molas e amortecedores",
      "Velas e bobinas",
      "Radiador e ventoinha",
      "Alternador e bateria"
    ],
    "correta": 0,
    "explicacao": "As molas absorvem as irregularidades e os amortecedores controlam a oscilação."
  },
  {
    "id": 294,
    "categoria": "Mecânica",
    "enunciado": "A bobina de ignição:",
    "alternativas": [
      "Resfria o motor",
      "Gera a alta tensão que alimenta as velas de ignição",
      "Filtra o combustível",
      "Armazena o óleo"
    ],
    "correta": 1,
    "explicacao": "A bobina transforma a baixa tensão da bateria em alta tensão para gerar a faísca nas velas."
  },
  {
    "id": 295,
    "categoria": "Mecânica",
    "enunciado": "O sistema de escapamento tem a função de:",
    "alternativas": [
      "Resfriar o óleo",
      "Injetar combustível",
      "Conduzir os gases queimados do motor para fora do veículo",
      "Carregar a bateria"
    ],
    "correta": 2,
    "explicacao": "O escapamento leva os gases para fora, reduz o ruído e abriga o catalisador."
  },
  {
    "id": 296,
    "categoria": "Meio ambiente e cidadania",
    "enunciado": "O óleo lubrificante usado deve ser:",
    "alternativas": [
      "Despejado no solo",
      "Jogado na rede de esgoto",
      "Queimado em terrenos baldios",
      "Entregue em postos de coleta ou oficinas que façam o descarte correto"
    ],
    "correta": 3,
    "explicacao": "O óleo usado é resíduo perigoso, que contamina solo e água. A coleta permite o rerrefino."
  },
  {
    "id": 297,
    "categoria": "Meio ambiente e cidadania",
    "enunciado": "Os pneus inservíveis devem:",
    "alternativas": [
      "Ser devolvidos a pontos de coleta e destinados à reciclagem",
      "Ser queimados",
      "Ser jogados em terrenos baldios",
      "Ser deixados nas ruas"
    ],
    "correta": 0,
    "explicacao": "Pneus descartados acumulam água, favorecendo mosquitos, e queimados poluem o ar. O correto é a destinação para reciclagem."
  },
  {
    "id": 298,
    "categoria": "Meio ambiente e cidadania",
    "enunciado": "As baterias usadas de veículos devem ser:",
    "alternativas": [
      "Jogadas no lixo comum",
      "Devolvidas ao comerciante ou ao fabricante para o descarte adequado",
      "Enterradas no quintal",
      "Abertas para reaproveitar o ácido"
    ],
    "correta": 1,
    "explicacao": "Baterias têm chumbo e ácido. A devolução ao comerciante ou fabricante garante o tratamento adequado (logística reversa)."
  },
  {
    "id": 299,
    "categoria": "Meio ambiente e cidadania",
    "enunciado": "O gás carbônico (CO₂) emitido pelos veículos contribui principalmente para:",
    "alternativas": [
      "A formação de nuvens de chuva",
      "O aumento da camada de ozônio",
      "O efeito estufa e o aquecimento global",
      "A purificação do ar"
    ],
    "correta": 2,
    "explicacao": "O CO₂ retém calor na atmosfera, intensificando o efeito estufa."
  },
  {
    "id": 300,
    "categoria": "Meio ambiente e cidadania",
    "enunciado": "O monóxido de carbono, gás tóxico emitido pelos veículos, é perigoso porque:",
    "alternativas": [
      "Tem cheiro agradável e é inofensivo",
      "Melhora a respiração",
      "Aumenta a visibilidade",
      "Pode causar intoxicação, principalmente em locais fechados"
    ],
    "correta": 3,
    "explicacao": "O monóxido de carbono não tem cheiro nem cor e impede o sangue de transportar oxigênio. Nunca deixe o motor ligado em garagem fechada."
  },
  {
    "id": 301,
    "categoria": "Meio ambiente e cidadania",
    "enunciado": "A fumaça preta saindo do escapamento de um veículo a diesel normalmente indica:",
    "alternativas": [
      "Combustão inadequada, em geral por desregulagem ou falta de manutenção",
      "Motor novo e bem regulado",
      "Uso do combustível ideal",
      "Excesso de ar sempre"
    ],
    "correta": 0,
    "explicacao": "Fumaça preta é sinal de combustível queimando mal, por excesso de combustível ou falta de ar."
  },
  {
    "id": 302,
    "categoria": "Meio ambiente e cidadania",
    "enunciado": "É uma atitude de cidadania no trânsito:",
    "alternativas": [
      "Estacionar rapidamente em vaga reservada",
      "Respeitar as vagas reservadas a idosos e pessoas com deficiência",
      "Usar a vaga reservada se estiver com pressa",
      "Ocupar a vaga por ter um carro novo"
    ],
    "correta": 1,
    "explicacao": "Essas vagas garantem acesso a quem tem dificuldade de locomoção. Usá-las sem credencial é infração."
  },
  {
    "id": 303,
    "categoria": "Meio ambiente e cidadania",
    "enunciado": "Obstruir a rampa de acessibilidade da calçada prejudica:",
    "alternativas": [
      "Apenas ciclistas",
      "Somente motoristas",
      "Cadeirantes, pessoas com mobilidade reduzida e carrinhos de bebê",
      "Ninguém"
    ],
    "correta": 2,
    "explicacao": "A rampa é o que permite subir e descer da calçada sobre rodas. Bloqueá-la impede a passagem dessas pessoas."
  },
  {
    "id": 304,
    "categoria": "Meio ambiente e cidadania",
    "enunciado": "A carona solidária contribui para:",
    "alternativas": [
      "Aumentar os congestionamentos",
      "Aumentar o consumo de combustível",
      "Aumentar a emissão de poluentes",
      "Reduzir o número de veículos nas ruas, os congestionamentos e a poluição"
    ],
    "correta": 3,
    "explicacao": "Cada carona é um carro a menos na rua, com menos combustível queimado e menos trânsito."
  },
  {
    "id": 305,
    "categoria": "Meio ambiente e cidadania",
    "enunciado": "Perto de hospitais e escolas, o condutor deve:",
    "alternativas": [
      "Evitar o uso da buzina, para reduzir o ruído",
      "Buzinar para avisar a todos",
      "Usar a buzina constantemente",
      "Aumentar o som do rádio"
    ],
    "correta": 0,
    "explicacao": "O silêncio é importante para pacientes e alunos. A buzina deve ficar para situações de risco."
  },
  {
    "id": 306,
    "categoria": "Meio ambiente e cidadania",
    "enunciado": "Os veículos elétricos contribuem para o meio ambiente porque:",
    "alternativas": [
      "Emitem mais fumaça que os a combustão",
      "Não emitem poluentes pelo escapamento durante o uso",
      "Usam o dobro de combustível",
      "Produzem mais ruído"
    ],
    "correta": 1,
    "explicacao": "O motor elétrico não queima combustível, por isso não emite gases no local onde o veículo roda."
  },
  {
    "id": 307,
    "categoria": "Meio ambiente e cidadania",
    "enunciado": "Alterar o escapamento para deixar o veículo mais barulhento é:",
    "alternativas": [
      "Permitido em qualquer situação",
      "Recomendado para ser mais visto",
      "Irregular, pois aumenta a poluição sonora e pode gerar multa",
      "Obrigatório em motocicletas"
    ],
    "correta": 2,
    "explicacao": "Modificar o escapamento de forma a aumentar o ruído contraria as normas e sujeita o condutor a multa."
  },
  {
    "id": 308,
    "categoria": "Meio ambiente e cidadania",
    "enunciado": "Jogar água em pedestres ao passar por poças é um comportamento que demonstra:",
    "alternativas": [
      "Habilidade ao volante",
      "Direção defensiva",
      "Atenção ao trânsito",
      "Falta de respeito e de cidadania"
    ],
    "correta": 3,
    "explicacao": "Molhar pedestres é desrespeito e também infração (art. 171 do CTB). Reduza ao passar por poças."
  },
  {
    "id": 309,
    "categoria": "Meio ambiente e cidadania",
    "enunciado": "O desperdício de combustível pode ser reduzido com:",
    "alternativas": [
      "Manutenção em dia e direção suave, sem acelerações e freadas bruscas",
      "Acelerações fortes",
      "Pneus descalibrados",
      "Andar em marcha reduzida e alta rotação"
    ],
    "correta": 0,
    "explicacao": "Motor regulado, pneus calibrados e condução suave exigem menos combustível."
  },
  {
    "id": 310,
    "categoria": "Meio ambiente e cidadania",
    "enunciado": "Atitudes de gentileza no trânsito, como dar passagem, ajudam a:",
    "alternativas": [
      "Aumentar os acidentes",
      "Reduzir conflitos e tornar o trânsito mais seguro",
      "Atrasar todos os motoristas",
      "Diminuir o respeito entre os usuários"
    ],
    "correta": 1,
    "explicacao": "A cortesia diminui disputas e reações agressivas, que são causa de acidentes."
  },
  {
    "id": 311,
    "categoria": "Sinalização",
    "enunciado": "As placas de regulamentação têm por finalidade:",
    "alternativas": [
      "Alertar para perigos à frente",
      "Indicar locais turísticos",
      "Informar as condições, proibições, obrigações ou restrições no uso da via",
      "Informar apenas o nome das ruas"
    ],
    "correta": 2,
    "explicacao": "As placas de regulamentação impõem regras: seu descumprimento é infração."
  },
  {
    "id": 312,
    "categoria": "Sinalização",
    "enunciado": "As placas de indicação servem para:",
    "alternativas": [
      "Proibir ultrapassagens",
      "Alertar sobre curvas",
      "Regulamentar a velocidade",
      "Orientar o condutor sobre direções, locais, serviços e atrativos"
    ],
    "correta": 3,
    "explicacao": "As placas de indicação têm caráter informativo e ajudam o usuário a se localizar e encontrar serviços."
  },
  {
    "id": 313,
    "categoria": "Sinalização",
    "enunciado": "Se o semáforo contraria uma placa de regulamentação, o condutor deve obedecer:",
    "alternativas": [
      "Ao semáforo",
      "À placa",
      "À que mais convier",
      "A nenhum dos dois"
    ],
    "correta": 0,
    "explicacao": "Art. 89 do CTB: as indicações do semáforo prevalecem sobre as dos demais sinais."
  },
  {
    "id": 314,
    "categoria": "Sinalização",
    "enunciado": "Tachas e tachões são exemplos de:",
    "alternativas": [
      "Marcas de regulamentação de velocidade",
      "Dispositivos auxiliares de sinalização viária",
      "Placas de advertência",
      "Equipamentos de segurança do veículo"
    ],
    "correta": 1,
    "explicacao": "São dispositivos fixados no pavimento que reforçam as marcas viárias e melhoram a visibilidade do traçado."
  },
  {
    "id": 315,
    "categoria": "Sinalização",
    "enunciado": "As marcas viárias na cor amarela são usadas, entre outras funções, para:",
    "alternativas": [
      "Separar fluxos do mesmo sentido",
      "Indicar sempre a faixa de pedestres",
      "Separar fluxos de sentidos opostos",
      "Demarcar apenas ciclofaixas"
    ],
    "correta": 2,
    "explicacao": "A cor amarela separa sentidos opostos e também marca restrições de estacionamento e parada."
  },
  {
    "id": 316,
    "categoria": "Sinalização",
    "enunciado": "As marcas viárias na cor branca são utilizadas, entre outras funções, para:",
    "alternativas": [
      "Separar sempre fluxos opostos",
      "Indicar obras",
      "Indicar atrativos turísticos",
      "Separar fluxos de mesmo sentido e indicar faixas de pedestres e linhas de retenção"
    ],
    "correta": 3,
    "explicacao": "O branco é usado para faixas de mesmo sentido, travessias, linhas de retenção, setas e legendas."
  },
  {
    "id": 317,
    "categoria": "Sinalização",
    "enunciado": "A sinalização vertical é composta por:",
    "alternativas": [
      "Placas e painéis colocados na posição vertical",
      "Linhas pintadas no pavimento",
      "Apenas sinais luminosos",
      "Gestos de agentes"
    ],
    "correta": 0,
    "explicacao": "Sinalização vertical é a das placas e painéis, fixados ao lado ou sobre a pista."
  },
  {
    "id": 318,
    "categoria": "Sinalização",
    "enunciado": "A sinalização semafórica é aquela feita por:",
    "alternativas": [
      "Marcas pintadas no solo",
      "Luzes de cores e símbolos que controlam o fluxo de veículos e pedestres",
      "Placas fixas",
      "Apitos"
    ],
    "correta": 1,
    "explicacao": "Semáforos usam indicações luminosas para alternar o direito de passagem entre veículos e pedestres."
  },
  {
    "id": 319,
    "categoria": "Sinalização",
    "enunciado": "Cones, cavaletes e fitas zebradas são exemplos de:",
    "alternativas": [
      "Sinalização de indicação turística",
      "Marcas de ciclovia",
      "Sinalização temporária e dispositivos auxiliares",
      "Placas de regulamentação de velocidade"
    ],
    "correta": 2,
    "explicacao": "São dispositivos portáteis ou provisórios usados para canalizar o tráfego e proteger obras e acidentes."
  },
  {
    "id": 320,
    "categoria": "Sinalização",
    "enunciado": "Os painéis de mensagem variável nas rodovias servem para:",
    "alternativas": [
      "Vender produtos",
      "Cobrar pedágio",
      "Regular a velocidade mínima",
      "Informar o condutor sobre as condições da via em tempo real"
    ],
    "correta": 3,
    "explicacao": "Os painéis eletrônicos avisam sobre acidentes, obras, neblina e congestionamentos no momento em que acontecem."
  }
];
