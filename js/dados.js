// Revistinhas, temas e palavras. Para criar conteúdo novo, edite este arquivo.
const N = 15;
const DIFFS = {
  facil:   { label: 'Fácil',   hint: 'Palavras na horizontal e na vertical', dirs: [[0,1],[1,0]] },
  medio:   { label: 'Médio',   hint: 'Agora também nas diagonais',            dirs: [[0,1],[1,0],[1,1],[-1,1]] },
  dificil: { label: 'Difícil', hint: 'Em todas as direções, até de trás pra frente', dirs: [[0,1],[1,0],[1,1],[-1,1],[0,-1],[-1,0],[-1,-1],[1,-1]] }
};
const MAGS = [
  { id: 'cinema', n: 1, title: 'Cinema em Cartaz', color: '#E63462', ink: '#FFFFFF', pages: [
    { t: 'Clássicos do cinema', w: ['Titanic','Casablanca','Psicose','Laranja Mecânica','Tubarão','Cantando na Chuva','O Mágico de Oz','O Poderoso Chefão','Os Pássaros','Tempos Modernos','Gladiador','Uma Linda Mulher'] },
    { t: 'Animações', w: ['Shrek','Moana','Aladdin','Mulan','Viva','Encanto','Procurando Nemo','O Rei Leão','Divertida Mente','Madagascar','Os Incríveis','Enrolados'] },
    { t: 'Cinema brasileiro', w: ['Bacurau','Carandiru','Ainda Estou Aqui','Cidade de Deus','Tropa de Elite','Lisbela','O Palhaço','De Pernas pro Ar','Elis','Cazuza','Marighella','Central do Brasil'] },
    { t: 'Nos bastidores', w: ['Diretor','Roteiro','Cena','Claquete','Câmera','Elenco','Figurino','Trilha','Montagem','Estreia','Dublagem','Bilheteria'] },
    { t: 'Gêneros de filme', w: ['Comédia','Drama','Terror','Suspense','Romance','Faroeste','Musical','Fantasia','Aventura','Documentário','Animação','Ficção'] },
    { t: 'Sessão pipoca', w: ['Pipoca','Telão','Ingresso','Poltrona','Refrigerante','Pré-estreia','Legenda','Sessão','Escurinho','Projetor','Créditos','Lanterninha'] },
    { t: 'Noite de premiação', w: ['Oscar','Estatueta','Tapete vermelho','Cannes','Veneza','Berlim','Globo de Ouro','Indicado','Vencedor','Discurso','Envelope','Palma de Ouro'] },
    { t: 'Ficção científica', w: ['Robô','Nave','Galáxia','Alienígena','Ciborgue','Teletransporte','Asteroide','Clone','Viagem no tempo','Distopia','Holograma','Marte'] },
    { t: 'Noite de terror', w: ['Vampiro','Zumbi','Fantasma','Bruxa','Lobisomem','Múmia','Casa assombrada','Exorcismo','Maldição','Grito','Possessão','Cemitério'] },
    { t: 'Contos de fadas', w: ['Cinderela','Branca de Neve','Rapunzel','Pinóquio','Peter Pan','Alice','Bela Adormecida','Chapeuzinho','Pequena Sereia','Gato de Botas','Pequeno Polegar','João e Maria'] }
  ]},
  { id: 'musica', n: 2, title: 'Som na Caixa', color: '#FFB400', ink: '#1A1C2E', pages: [
    { t: 'Instrumentos', w: ['Violão','Guitarra','Bateria','Piano','Sanfona','Pandeiro','Cavaquinho','Flauta','Saxofone','Violino','Trompete','Baixo'] },
    { t: 'Ritmos brasileiros', w: ['Samba','Bossa nova','Forró','Frevo','Axé','Pagode','Sertanejo','MPB','Xote','Chorinho','Maracatu','Baião'] },
    { t: 'Ícones da MPB', w: ['Caetano','Gil','Elis','Chico','Gal','Bethânia','Djavan','Milton','Tom Jobim','Cazuza','Rita Lee','Tim Maia'] },
    { t: 'Rock no palco', w: ['Amplificador','Palheta','Distorção','Solo','Refrão','Vocalista','Pedaleira','Palco','Baterista','Microfone','Acorde','Repertório'] },
    { t: 'Teoria musical', w: ['Nota','Escala','Melodia','Harmonia','Ritmo','Compasso','Partitura','Clave','Pausa','Tempo','Oitava','Arpejo'] },
    { t: 'Dia de festival', w: ['Festival','Atração','Pulseira','Acampamento','Pista','Camarote','Banda','Plateia','Multidão','Programação','Confete','Bis'] },
    { t: 'Ritmos do mundo', w: ['Tango','Salsa','Ópera','Fado','Flamenco','Bolero','Valsa','Cúmbia','Merengue','Mambo','Rumba','Polca'] },
    { t: 'No estúdio', w: ['Gravação','Mixagem','Produtor','Microfone','Masterização','Mesa de som','Álbum','Gravadora','Faixa','Vinil','Coletânea','Fita cassete'] },
    { t: 'Cantoras brasileiras', w: ['Anitta','Ivete','Ludmilla','Marisa Monte','Elza Soares','Clara Nunes','Alcione','Daniela Mercury','Marília Mendonça','Pitty','Iza','Zélia Duncan'] },
    { t: 'Rock brasileiro', w: ['Legião Urbana','Titãs','Paralamas','Barão Vermelho','Capital Inicial','Os Mutantes','Biquíni Cavadão','Engenheiros','Plebe Rude','Raimundos','Sepultura','Ultraje a Rigor'] }
  ]},
  { id: 'series', n: 3, title: 'Maratona de Séries', color: '#14A3A6', ink: '#FFFFFF', pages: [
    { t: 'Séries clássicas', w: ['Arquivo X','Anos Incríveis','A Feiticeira','Barrados no Baile','Três é Demais','Dinossauros','Profissão Perigo','A Família Addams','Os Monstros','Jeannie é um Gênio','Plantão Médico','Super Máquina'] },
    { t: 'Papo de série', w: ['Temporada','Episódio','Piloto','Maratona','Derivada','Final','Roteirista','Renovada','Cancelada','Estreia','Capítulo','Personagem'] },
    { t: 'Fantasia e ficção', w: ['Castelo Rá-Tim-Bum','Cidade Invisível','A Casa do Dragão','Os Anéis de Poder','A Roda do Tempo','Terra de Gigantes','O Elo Perdido','A Ilha da Fantasia','Hora de Aventura','Caverna do Dragão','Mundo da Lua','Ruptura'] },
    { t: 'Comédias brasileiras', w: ['Os Normais','A Grande Família','Sai de Baixo','Toma Lá Dá Cá','Vai Que Cola','Tapas e Beijos','Os Trapalhões','Escolinha','Casseta e Planeta','Sob Nova Direção','Zorra Total','Chaves'] },
    { t: 'Crime e suspense', w: ['Irmandade','Bom Dia Verônica','Sintonia','Cidade dos Homens','Dupla Identidade','Os Outros','Justiça','Força-Tarefa','O Mecanismo','Carcereiros','Arcanjo Renegado','Psi'] },
    { t: 'Novelas inesquecíveis', w: ['Avenida Brasil','Pantanal','O Clone','Vale Tudo','Roque Santeiro','Tieta','A Favorita','Carrossel','Terra Nostra','O Rei do Gado','Renascer','Explode Coração'] },
    { t: 'Desenhos animados', w: ['Pica-Pau','Pernalonga','Papa-Léguas','Patolino','Frajola','Piu-Piu','Zé Colmeia','Manda-Chuva','Corrida Maluca','Turma da Mônica','Superpoderosas','Bob Esponja'] },
    { t: 'Sofá e controle', w: ['Controle remoto','Sofá','Pipoca','Cobertor','Pantufa','Assinatura','Perfil','Legenda','Dublado','Almofada','Televisão','Pausa'] },
    { t: 'Plantão médico', w: ['Hospital','Cirurgia','Plantão','Residente','Enfermeira','Estetoscópio','Diagnóstico','UTI','Ambulância','Jaleco','Emergência','Prontuário'] },
    { t: 'Confinados na TV', w: ['Confinamento','Paredão','Eliminação','Votação','Líder','Prova','Anjo','Imunidade','Torcida','Finalista','Confessionário','Aliança'] }
  ]},
  { id: 'variedades', n: 4, title: 'Variedades', color: '#6A4CE0', ink: '#FFFFFF', pages: [
    { t: 'Jogos eletrônicos', w: ['Console','Controle','Fliperama','Fase','Chefão','Pontuação','Multijogador','Personagem','Salvar','Placar','Recorde','Vida extra'] },
    { t: 'Dia de futebol', w: ['Bandeirinha','Escanteio','Pênalti','Impedimento','Zagueiro','Goleiro','Árbitro','Cartão','Torcida','Estádio','Chuteira','Drible'] },
    { t: 'Comida de festa', w: ['Brigadeiro','Beijinho','Coxinha','Pastel','Empada','Quibe','Pudim','Cajuzinho','Esfirra','Pipoca','Bolo','Guaraná'] },
    { t: 'Pé na estrada', w: ['Passaporte','Mala','Aeroporto','Praia','Hotel','Mochila','Roteiro','Câmera','Mapa','Bagagem','Turista','Cruzeiro'] },
    { t: 'Bichos do Brasil', w: ['Capivara','Tucano','Onça','Jacaré','Preguiça','Tamanduá','Arara','Mico-leão','Boto','Lobo-guará','Seriema','Quati'] },
    { t: 'Espaço sideral', w: ['Planeta','Estrela','Cometa','Galáxia','Lua','Saturno','Júpiter','Astronauta','Foguete','Órbita','Eclipse','Nebulosa'] },
    { t: 'Frutas do Brasil', w: ['Abacaxi','Manga','Jabuticaba','Maracujá','Goiaba','Pitanga','Caju','Acerola','Melancia','Banana','Cupuaçu','Açaí'] },
    { t: 'Profissões', w: ['Médico','Professor','Bombeiro','Advogado','Engenheiro','Cozinheiro','Piloto','Dentista','Arquiteto','Jornalista','Veterinário','Costureira'] },
    { t: 'Festa junina', w: ['Quadrilha','Fogueira','Quentão','Paçoca','Pamonha','Canjica','Bandeirinha','Arraial','Sanfona','Chapéu','Curau','Pescaria'] },
    { t: 'Clima de Natal', w: ['Presente','Papai Noel','Rena','Pinheiro','Estrela','Trenó','Panetone','Ceia','Guirlanda','Pisca-pisca','Rabanada','Amigo secreto'] }
  ]},
    { id: 'crepusculo', colecao: 'Saga Crepúsculo', n: 5, title: 'Crepúsculo', color: '#B3203A', ink: '#FFFFFF', pages: [
    { t: 'Personagens', w: ['Bella','Edward','Charlie','Renée','Jacob','Alice','Jasper','Rosalie','Emmett','Carlisle','Esme','Billy'] },
    { t: 'Os Cullen e seus dons', w: ['Médico','Vegetariano','Imortal','Palidez','Olhos dourados','Telepatia','Visões','Força','Velocidade','Mansão','Família','Piano'] },
    { t: 'A cidade de Forks', w: ['Forks','Chuva','Neblina','Floresta','Escola','Delegacia','Lanchonete','Caminhonete','Península','Musgo','Nublado','Pinheiros'] },
    { t: 'Na escola', w: ['Biologia','Laboratório','Microscópio','Refeitório','Ginásio','Vôlei','Matrícula','Armário','Professor','Caderno','Corredor','Prova'] },
    { t: 'Segredos de vampiro', w: ['Sangue','Veneno','Sede','Caçada','Clã','Nômade','Pele','Diamante','Gelado','Mármore','Eternidade','Instinto'] },
    { t: 'A partida de beisebol', w: ['Beisebol','Tempestade','Trovão','Clareira','Taco','Bola','Arremesso','James','Victoria','Laurent','Rastreador','Ameaça'] },
    { t: 'Fuga para Phoenix', w: ['Phoenix','Arizona','Hotel','Aeroporto','Estúdio de balé','Telefonema','Armadilha','Espelho','Mordida','Hospital','Fuga','Esconderijo'] },
    { t: 'O leão e o cordeiro', w: ['Clareira','Flores','Sol','Brilho','Segredo','Confissão','Leão','Cordeiro','Destino','Amor','Perigo','Coração'] },
    { t: 'Baile de formatura', w: ['Baile','Formatura','Vestido','Gesso','Dança','Terno','Convite','Música','Fotografia','Salão','Valsa','Promessa'] },
    { t: 'Lendas quileutes', w: ['La Push','Quileute','Praia','Lenda','Tratado','Fronteira','Os Frios','Lobos','Fogueira','Reserva','Tribo','Ancestrais'] }
  ]},
  { id: 'lua-nova', colecao: 'Saga Crepúsculo', n: 6, title: 'Lua Nova', color: '#3F5277', ink: '#FFFFFF', pages: [
    { t: 'Personagens', w: ['Bella','Edward','Jacob','Charlie','Alice','Jasper','Sam','Paul','Embry','Quil','Jared','Emily'] },
    { t: 'Aniversário de dezoito anos', w: ['Aniversário','Presente','Bolo','Papel','Corte','Sangue','Festa','Velas','Câmera','Álbum','Ingressos','Embrulho'] },
    { t: 'A despedida', w: ['Floresta','Adeus','Promessa','Partida','Vazio','Silêncio','Saudade','Pesadelo','Grito','Escuridão','Solidão','Ausência'] },
    { t: 'Oficina de motos', w: ['Motocicleta','Garagem','Oficina','Peças','Ferramenta','Capacete','Acelerador','Embreagem','Freio','Trilha','Adrenalina','Gasolina'] },
    { t: 'A matilha', w: ['Lobisomem','Matilha','Alfa','Transformação','Pelo','Uivo','Febre','Calor','Patrulha','Tatuagem','Quileute','Território'] },
    { t: 'Salto do penhasco', w: ['Penhasco','Mergulho','Oceano','Ondas','Correnteza','Afogamento','Resgate','Água','Frio','Voz','Rochas','Maré'] },
    { t: 'Corrida até a Itália', w: ['Itália','Volterra','Torre','Relógio','Praça','São Marcos','Capa vermelha','Fonte','Multidão','Sol','Avião','Pressa'] },
    { t: 'Os Volturi', w: ['Volturi','Aro','Caius','Marcus','Jane','Alec','Felix','Demetri','Heidi','Trono','Guarda','Lei'] },
    { t: 'Victoria à espreita', w: ['Victoria','Laurent','Vingança','Caçada','Clareira','Ruiva','Rastro','Lobos','Emboscada','Fuga','Perseguição','Perigo'] },
    { t: 'A volta para casa', w: ['Reencontro','Perdão','Votação','Família','Imortalidade','Escolha','Janela','Tratado','Ameaça','Castigo','Abraço','Verdade'] }
  ]},
  { id: 'eclipse', colecao: 'Saga Crepúsculo', n: 7, title: 'Eclipse', color: '#6E3A93', ink: '#FFFFFF', pages: [
    { t: 'Personagens', w: ['Bella','Edward','Jacob','Charlie','Alice','Jasper','Rosalie','Emmett','Seth','Leah','Riley','Victoria'] },
    { t: 'Exército de recém-criados', w: ['Recém-criado','Exército','Seattle','Desaparecidos','Ataques','Notícias','Força','Descontrole','Sede','Riley','Treinamento','Batalha'] },
    { t: 'O passado de Jasper', w: ['Jasper','Guerra','Cicatrizes','Texas','Soldado','Maria','Major','Estratégia','Combate','Peter','Charlotte','Território'] },
    { t: 'A história de Rosalie', w: ['Rosalie','Rochester','Noivo','Casamento','Vingança','Beleza','Rosas','Bebê','Emmett','Urso','Montanhas','Desejo'] },
    { t: 'Lendas da tribo', w: ['Fogueira','Conselho','Lendas','Taha Aki','Espírito','Terceira esposa','Sacrifício','Guerreiros','Ancestrais','Fria','Lobos','Histórias'] },
    { t: 'Pedido de casamento', w: ['Anel','Pedido','Casamento','Noivado','Promessa','Aliança','Eternidade','Condição','Faculdade','Dartmouth','Compromisso','Acordo'] },
    { t: 'Barraca na montanha', w: ['Barraca','Montanha','Nevasca','Frio','Saco de dormir','Calor','Jacob','Beijo','Acampamento','Vento','Neve','Ciúmes'] },
    { t: 'A grande batalha', w: ['Batalha','Clareira','Treino','Aliança','Lobos','Vampiros','Estratégia','Vitória','Ferido','Fogo','Fumaça','Rastro'] },
    { t: 'Triângulo amoroso', w: ['Ciúmes','Escolha','Coração','Amizade','Paixão','Beijo','Dúvida','Lágrimas','Sol','Lua','Rivais','Decisão'] },
    { t: 'Formatura em Forks', w: ['Formatura','Diploma','Beca','Discurso','Festa','Convite','Alice','Visão','Ameaça','Exército','Plano','Celebração'] }
  ]},
  { id: 'amanhecer', colecao: 'Saga Crepúsculo', n: 8, title: 'Amanhecer', color: '#D29A2E', ink: '#1A1C2E', pages: [
    { t: 'Personagens', w: ['Bella','Edward','Jacob','Renesmee','Charlie','Sue','Seth','Leah','Alice','Jasper','Carlisle','Emmett'] },
    { t: 'O casamento', w: ['Casamento','Noiva','Vestido','Véu','Buquê','Votos','Altar','Convidados','Bolo','Festa','Lua de mel','Brinde'] },
    { t: 'Ilha Esme', w: ['Ilha','Esme','Rio de Janeiro','Praia','Lancha','Mar','Areia','Xadrez','Penas','Travesseiro','Mergulho','Gustavo'] },
    { t: 'Uma gravidez inesperada', w: ['Gravidez','Bebê','Barriga','Sangue','Copo','Canudo','Fraqueza','Ossos','Médico','Ultrassom','Rosalie','Proteção'] },
    { t: 'Nasce Renesmee', w: ['Renesmee','Nessie','Parto','Veneno','Coração','Transformação','Berço','Recém-nascida','Cachos','Medalhão','Carinho','Milagre'] },
    { t: 'Bella vampira', w: ['Força','Velocidade','Escudo','Sede','Caçada','Puma','Olhos vermelhos','Espelho','Imortal','Beleza','Queda de braço','Chalé'] },
    { t: 'As testemunhas', w: ['Testemunha','Denali','Tanya','Eleazar','Carmen','Kate','Garrett','Zafrina','Benjamin','Amun','Siobhan','Alistair'] },
    { t: 'Os dons', w: ['Escudo','Visão','Telepatia','Ilusão','Elementos','Choque','Rastreador','Emoções','Agonia','Sentidos','Vínculos','Toque'] },
    { t: 'O confronto na neve', w: ['Neve','Clareira','Inverno','Volturi','Irina','Acusação','Criança imortal','Alice','Nahuel','Prova','Trégua','Paz'] },
    { t: 'Para sempre', w: ['Eternidade','Amor','Família','Promessa','Futuro','Felicidade','Pensamentos','Escudo','Lar','Abraço','Destino','Para sempre'] }
  ]},
  { id: 'sol-da-meia-noite', colecao: 'Saga Crepúsculo', n: 9, title: 'Sol da Meia-Noite', color: '#22304F', ink: '#FFFFFF', pages: [
    { t: 'Pela visão de Edward', w: ['Edward','Pensamentos','Mentes','Silêncio','Curiosidade','Controle','Tentação','Culpa','Monstro','Sede','Proteção','Vozes'] },
    { t: 'O primeiro dia de aula', w: ['Biologia','Cheiro','Aroma','Fúria','Fuga','Alasca','Denali','Tanya','Ausência','Retorno','Mesa','Laboratório'] },
    { t: 'O acidente na neve', w: ['Acidente','Van','Gelo','Estacionamento','Tyler','Impacto','Mão','Amassado','Hospital','Mentira','Testemunha','Carlisle'] },
    { t: 'A mente dos colegas', w: ['Mike','Jessica','Angela','Eric','Tyler','Lauren','Ben','Fofoca','Convite','Baile','Ciúme','Rumor'] },
    { t: 'Noite em Port Angeles', w: ['Port Angeles','Livraria','Restaurante','Cogumelos','Beco','Perigo','Resgate','Carro','Noite','Conversa','Confissão','Jantar'] },
    { t: 'Conversas com Alice', w: ['Alice','Visões','Futuro','Amizade','Previsão','Escolhas','Caminhos','Esperança','Aposta','Irmã','Alegria','Mudança'] },
    { t: 'A família reunida', w: ['Carlisle','Esme','Rosalie','Emmett','Jasper','Alice','Votação','Discussão','Segredo','Risco','Lealdade','Apoio'] },
    { t: 'Os nômades', w: ['James','Victoria','Laurent','Caçador','Obsessão','Perseguição','Estratégia','Plano','Separação','Isca','Rastreador','Jogo'] },
    { t: 'Corrida contra o tempo', w: ['Phoenix','Avião','Estúdio de balé','Fogo','Veneno','Escolha','Sangue','Coragem','Medo','Salvação','Hospital','Alívio'] },
    { t: 'Edward e Bella', w: ['Amor','Destino','Promessa','Clareira','Sol','Brilho','Piano','Canção de ninar','Leão','Cordeiro','Coração','Eternidade'] }
  ]}
];
