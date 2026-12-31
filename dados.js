// ===== TUDO O QUE VOCÊ MUDA NO SITE FICA AQUI =====
// Texto sempre entre aspas. Não apague as vírgulas.
const SITE = {
  // Deixe vazio: no GitHub Pages o site descobre sozinho. Só preencha se usar endereço próprio. Exemplo: "duzixgames/duzixgames"
  repositorio: "",

  // Página "Apoiar". Enquanto a chave e o QR estiverem vazios, ela mostra "em breve".
  apoio: {
    titulo: "Gostou do Duzgard? Apoie o desenvolvimento",
    texto: "O jogo é de graça e continua assim. Se quiser ajudar a fazer as próximas versões, mande qualquer valor por Pix.",
    chave: "",            // chave aleatória do Pix. Nunca coloque CPF, telefone ou e-mail aqui
    qr: "",               // nome da imagem do QR Code. Exemplo: "pix-qr.png"
    aviso: "É uma doação opcional: não libera nada no jogo e não dá vantagem a ninguém. O banco mostra o nome de quem recebe antes de você confirmar. Se você é menor de idade, peça a um responsável."
  },

  jogos: [
    {
      id: "survivors",                      // começo da etiqueta de cada versão no GitHub: survivors-1.0
      nome: "Duzgard Survivors",      // mudou o nome do jogo? troque só aqui
      icone: "survivors-icone.webp",
      capa: "survivors-capa.webp",
      cor: "#E21B50",
      frase: "Um herói, uma arma e dez minutos para sobreviver ao reino inteiro.",
      sobre: "O primeiro jogo do mundo de Duzgard. Corra pelo mapa enquanto suas armas atacam sozinhas. Suba de nível, junte armas e livros, descubra como cada uma das 13 armas evolui e tente chegar vivo ao último chefe.",
      telas: [
        ["survivors-reino-luta.webp", "Horda com o Ceifador do Abismo na Fronteira do Reino"],
        ["survivors-natal-luta.webp", "Rei Quebra-Nozes e biscoitos no Natal Sombrio"],
        ["survivors-reino-potes.webp", "Potes de moedas, cristais e vida perto do começo"],
        ["survivors-natal-potes.webp", "Casa de biscoito e presentes no Natal Sombrio"]
      ],
      // Uma partida, do começo ao fim. Cada linha: tempo, o que acontece, detalhe, imagem (ou vazio).
      partida: {
        "Fronteira do Reino": [
          ["0:00", "Você e uma arma", "O primeiro minuto é mais leve. Aproveite para subir de nível.", ""],
          ["2:00", "Primeira horda", "", ""],
          ["3:00", "Ceifador do Abismo", "", "survivors-chefe-ceifador.webp"],
          ["4:15", "Segunda horda", "", ""],
          ["5:30", "Rei Esqueleto", "", "survivors-chefe-rei-esqueleto.webp"],
          ["6:45", "Terceira horda", "", ""],
          ["7:45", "Ent Corrompido", "", "survivors-chefe-ent.webp"],
          ["9:00", "Última horda", "", ""],
          ["10:00", "Dragão das Cinzas", "Derrote o dragão e a jornada é sua.", "survivors-chefe-dragao.webp"]
        ],
        "Natal Sombrio": [
          ["0:00", "Você e uma arma", "O primeiro minuto é mais leve. Aproveite para subir de nível.", ""],
          ["2:00", "Primeira horda", "", ""],
          ["3:00", "Rei Quebra-Nozes", "", "survivors-chefe-quebra-rei.webp"],
          ["4:15", "Segunda horda", "", ""],
          ["5:30", "Krampus", "", "survivors-chefe-krampus.webp"],
          ["6:45", "Terceira horda", "", ""],
          ["7:45", "Rainha da Nevasca", "", "survivors-chefe-rainha-gelo.webp"],
          ["9:00", "Última horda", "", ""],
          ["10:00", "Papai Noel Sombrio", "Ele leu a lista e não gostou do que viu.", "survivors-chefe-noel.webp"]
        ]
      },
      herois: [
        ["survivors-heroi-knight.webp", "Cavaleiro do Alvorecer"],
        ["survivors-heroi-druid.webp", "Druida Silvestre"],
        ["survivors-heroi-mist-guard.webp", "Vigia das Brumas"],
        ["survivors-heroi-rune-mage.webp", "Arcanista das Runas"],
        ["survivors-heroi-sun-sentinel.webp", "Sentinela Solar"],
        ["survivors-heroi-rogue.webp", "Ladina das Sombras"],
        ["survivors-heroi-reptile.webp", "Reptiliano do Pântano"],
        ["survivors-heroi-barbarian.webp", "Bárbaro do Norte"],
        ["survivors-heroi-hunter.webp", "Caçador de Monstros"],
        ["survivors-heroi-necromancer.webp", "Necromante do Ossário"]
      ]
    }
    // Próximo jogo: copie o bloco acima, de { até }, ponha uma vírgula entre os dois e mude o id.
  ],

  // Novidades escritas à mão. As versões publicadas no GitHub entram sozinhas, não precisa repetir aqui.
  novidades: [
    { jogo: "survivors", versao: "1.0", data: "2026-12-29", titulo: "Bem-vindo a Duzgard", texto: [
      "Duzgard Survivors é o primeiro jogo do reino de Duzgard. Outros virão no mesmo mundo.",
      "Já dá para jogar com 10 heróis em 2 mapas, Fronteira do Reino e Natal Sombrio."] },
    { jogo: "survivors", versao: "0.41.0", data: "2026-12-28", titulo: "Cura pelo mapa e começo mais leve", texto: [
      "12 potes de vida espalhados pelo mapa. Com a vida cheia eles não quebram, então dá para guardar.",
      "Os monstros podem soltar poção de cura. Os de elite soltam bem mais.",
      "O primeiro minuto ficou mais fácil nos dois mapas."] },
    { jogo: "survivors", versao: "0.40.0", data: "2026-12-28", titulo: "Evoluções", texto: [
      "As 13 armas evoluem: leve a arma ao nível 5, encontre o livro certo e escolha a carta.",
      "Uma página de receitas no menu guarda o que você já descobriu.",
      "A lousa conta cada tentativa que ainda não deu certo."] },
    { jogo: "survivors", versao: "0.39.0", data: "2026-12-28", titulo: "Corpo vivo", texto: [
      "Animações novas para correr, pular, golpear, vencer e cair.",
      "Chefes avisam o golpe antes de bater.",
      "Cena nova quando o herói cai."] }
  ]
};
