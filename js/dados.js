// Revistinhas, temas e palavras. Para criar conteúdo novo, edite este arquivo.
const N = 15;
const DIFFS = {
  facil:   { label: 'Fácil',   hint: 'Palavras na horizontal e na vertical', dirs: [[0,1],[1,0]] },
  medio:   { label: 'Médio',   hint: 'Agora também nas diagonais',            dirs: [[0,1],[1,0],[1,1],[-1,1]] },
  dificil: { label: 'Difícil', hint: 'Em todas as direções, até de trás pra frente', dirs: [[0,1],[1,0],[1,1],[-1,1],[0,-1],[-1,0],[-1,-1],[1,-1]] }
};
/* Cada revistinha tem um caminho: [categoria, grupo, subgrupo...]. Os grupos são criados a partir dos caminhos. */
const MAGS = [
  { id: 'cinema', caminho: ['Cinema e Livros'], title: 'Cinema em Cartaz', color: '#E63462', ink: '#FFFFFF', capa: 'PIPOCA', pages: [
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
  { id: 'crepusculo', caminho: ['Cinema e Livros', 'Saga Crepúsculo'], title: 'Crepúsculo', color: '#B3203A', ink: '#FFFFFF', capa: 'MACA', pages: [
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
  { id: 'lua-nova', caminho: ['Cinema e Livros', 'Saga Crepúsculo'], title: 'Lua Nova', color: '#3F5277', ink: '#FFFFFF', capa: 'LOBO', pages: [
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
  { id: 'eclipse', caminho: ['Cinema e Livros', 'Saga Crepúsculo'], title: 'Eclipse', color: '#6E3A93', ink: '#FFFFFF', capa: 'ANEL', pages: [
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
  { id: 'amanhecer', caminho: ['Cinema e Livros', 'Saga Crepúsculo'], title: 'Amanhecer', color: '#D29A2E', ink: '#1A1C2E', capa: 'BERCO', pages: [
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
  { id: 'sol-da-meia-noite', caminho: ['Cinema e Livros', 'Saga Crepúsculo'], title: 'Sol da Meia-Noite', color: '#22304F', ink: '#FFFFFF', capa: 'PIANO', pages: [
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
  ]},
  { id: 'musica', caminho: ['Música'], title: 'Som na Caixa', color: '#FFB400', ink: '#1A1C2E', capa: 'SAMBA', pages: [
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
  { id: 'series', caminho: ['Séries e TV'], title: 'Maratona de Séries', color: '#14A3A6', ink: '#FFFFFF', capa: 'CHAVES', pages: [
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
  { id: 'festas', caminho: ['Datas Comemorativas'], title: 'Ano de Festas', color: '#C9392A', ink: '#FFFFFF', capa: 'FOLIA', pages: [
    { t: 'Ano-Novo', w: ['Virada','Fogos','Champanhe','Roupa branca','Contagem','Meia-noite','Promessas','Lentilha','Romã','Sete ondas','Calendário','Brinde'] },
    { t: 'Carnaval', w: ['Fantasia','Confete','Serpentina','Bloco','Trio elétrico','Marchinha','Samba-enredo','Escola de samba','Desfile','Máscara','Frevo','Folia'] },
    { t: 'Páscoa', w: ['Coelho','Ovo de chocolate','Cesta','Colomba','Domingo','Bacalhau','Ramos','Cordeiro','Renovação','Caça aos ovos','Embrulho','Família'] },
    { t: 'Dia das Mães', w: ['Mãe','Carinho','Flores','Cartão','Abraço','Café na cama','Almoço','Gratidão','Colo','Maio','Presente','Homenagem'] },
    { t: 'Dia dos Namorados', w: ['Namoro','Paixão','Chocolate','Buquê','Jantar','Carta','Coração','Junho','Santo Antônio','Beijo','Cinema','Surpresa'] },
    { t: 'Festa junina', w: ['Quadrilha','Fogueira','Quentão','Paçoca','Pamonha','Canjica','Bandeirinha','Arraial','Sanfona','Chapéu','Curau','Pescaria'] },
    { t: 'Dia dos Pais', w: ['Pai','Agosto','Gravata','Churrasco','Abraço','Herói','Cartão','Futebol','Conselho','Ferramentas','Almoço','Carinho'] },
    { t: 'Dia das Crianças', w: ['Brinquedo','Outubro','Pipa','Bola','Boneca','Bicicleta','Pião','Doces','Parque','Desenho','Bambolê','Alegria'] },
    { t: 'Dia das Bruxas', w: ['Bruxa','Abóbora','Vassoura','Caldeirão','Fantasma','Morcego','Teia','Caveira','Poção','Lua cheia','Chapéu pontudo','Saci'] },
    { t: 'Clima de Natal', w: ['Presente','Papai Noel','Rena','Pinheiro','Estrela','Trenó','Panetone','Ceia','Guirlanda','Pisca-pisca','Rabanada','Amigo secreto'] }
  ]},
  { id: 'natureza', caminho: ['Natureza'], title: 'Planeta Vivo', color: '#4F8A3A', ink: '#FFFFFF', capa: 'CORAL', pages: [
    { t: 'Bichos do Brasil', w: ['Capivara','Tucano','Onça','Jacaré','Preguiça','Tamanduá','Arara','Mico-leão','Boto','Lobo-guará','Seriema','Quati'] },
    { t: 'Espaço sideral', w: ['Planeta','Estrela','Cometa','Galáxia','Lua','Saturno','Júpiter','Astronauta','Foguete','Órbita','Eclipse','Nebulosa'] },
    { t: 'Fundo do mar', w: ['Baleia','Tubarão','Polvo','Água-viva','Coral','Estrela-do-mar','Cavalo-marinho','Tartaruga','Arraia','Lula','Golfinho','Ostra'] },
    { t: 'Aves', w: ['Beija-flor','Sabiá','Bem-te-vi','Coruja','Papagaio','Gavião','Pavão','Flamingo','Pelicano','Canário','Andorinha','Garça'] },
    { t: 'Dinossauros', w: ['Fóssil','Tiranossauro','Velociraptor','Tricerátops','Estegossauro','Braquiossauro','Pterossauro','Jurássico','Cretáceo','Paleontólogo','Extinção','Meteoro'] },
    { t: 'Insetos', w: ['Borboleta','Formiga','Abelha','Joaninha','Libélula','Gafanhoto','Grilo','Besouro','Vaga-lume','Cigarra','Mosquito','Louva-a-deus'] },
    { t: 'Flores e árvores', w: ['Ipê','Rosa','Girassol','Orquídea','Margarida','Bromélia','Jacarandá','Pau-brasil','Palmeira','Jatobá','Araucária','Vitória-régia'] },
    { t: 'Biomas brasileiros', w: ['Amazônia','Cerrado','Caatinga','Pantanal','Pampa','Mata Atlântica','Mangue','Restinga','Floresta','Savana','Várzea','Chapada'] },
    { t: 'Clima e tempo', w: ['Chuva','Sol','Nuvem','Vento','Trovão','Relâmpago','Arco-íris','Neblina','Granizo','Garoa','Temperatura','Estação'] },
    { t: 'Rios e cachoeiras', w: ['Amazonas','São Francisco','Paraná','Tietê','Iguaçu','Tocantins','Cachoeira','Nascente','Foz','Afluente','Margem','Correnteza'] }
  ]},
  { id: 'comidas', caminho: ['Comidas'], title: 'Sabores do Brasil', color: '#C8662A', ink: '#FFFFFF', capa: 'CUSCUZ', pages: [
    { t: 'Comida de festa', w: ['Brigadeiro','Beijinho','Coxinha','Pastel','Empada','Quibe','Pudim','Cajuzinho','Esfirra','Pipoca','Bolo','Guaraná'] },
    { t: 'Frutas do Brasil', w: ['Abacaxi','Manga','Jabuticaba','Maracujá','Goiaba','Pitanga','Caju','Acerola','Melancia','Banana','Cupuaçu','Açaí'] },
    { t: 'Comidas típicas', w: ['Feijoada','Moqueca','Acarajé','Pão de queijo','Tacacá','Baião de dois','Vatapá','Churrasco','Arroz carreteiro','Barreado','Galinhada','Escondidinho'] },
    { t: 'Doces caseiros', w: ['Doce de leite','Goiabada','Cocada','Quindim','Pé de moleque','Arroz-doce','Bolo de fubá','Ambrosia','Mungunzá','Paçoca','Doce de abóbora','Romeu e Julieta'] },
    { t: 'Café da manhã', w: ['Café','Leite','Pão francês','Manteiga','Requeijão','Tapioca','Cuscuz','Mamão','Suco','Bolo','Queijo','Ovo mexido'] },
    { t: 'Feira livre', w: ['Tomate','Cebola','Alho','Batata','Cenoura','Abobrinha','Chuchu','Alface','Couve','Pimentão','Mandioca','Quiabo'] },
    { t: 'Temperos', w: ['Açafrão','Pimenta','Cominho','Orégano','Salsinha','Cebolinha','Coentro','Colorau','Louro','Manjericão','Alecrim','Noz-moscada'] },
    { t: 'Padaria', w: ['Sonho','Rosca','Broa','Bisnaguinha','Baguete','Bolo de cenoura','Torta','Fornada','Padeiro','Massa','Fermento','Balcão'] },
    { t: 'Na cozinha', w: ['Panela','Frigideira','Colher','Concha','Escumadeira','Ralador','Peneira','Fogão','Forno','Liquidificador','Avental','Tábua'] },
    { t: 'Bebidas', w: ['Chimarrão','Tereré','Caldo de cana','Água de coco','Chá','Limonada','Vitamina','Refresco','Cajuína','Mate','Café','Guaraná'] }
  ]},
  { id: 'lazer', caminho: ['Esporte e Lazer'], title: 'Hora do Jogo', color: '#2F6DB5', ink: '#FFFFFF', capa: 'XADREZ', pages: [
    { t: 'Dia de futebol', w: ['Bandeirinha','Escanteio','Pênalti','Impedimento','Zagueiro','Goleiro','Árbitro','Cartão','Torcida','Estádio','Chuteira','Drible'] },
    { t: 'Jogos eletrônicos', w: ['Console','Controle','Fliperama','Fase','Chefão','Pontuação','Multijogador','Personagem','Salvar','Placar','Recorde','Vida extra'] },
    { t: 'Pé na estrada', w: ['Passaporte','Mala','Aeroporto','Praia','Hotel','Mochila','Roteiro','Câmera','Mapa','Bagagem','Turista','Cruzeiro'] },
    { t: 'Olimpíadas', w: ['Medalha','Pódio','Tocha','Atletismo','Natação','Ginástica','Judô','Vôlei','Maratona','Recorde','Ouro','Prata'] },
    { t: 'Brincadeiras de rua', w: ['Pique-esconde','Amarelinha','Queimada','Pipa','Bolinha de gude','Pega-pega','Pular corda','Elástico','Estátua','Ciranda','Passa anel','Corre cotia'] },
    { t: 'Jogos de tabuleiro', w: ['Xadrez','Dama','Dominó','Dado','Peão','Tabuleiro','Baralho','Bingo','Rei','Rainha','Torre','Cavalo'] },
    { t: 'Dia de praia', w: ['Guarda-sol','Protetor solar','Canga','Onda','Concha','Castelo de areia','Prancha','Biquíni','Sorvete','Picolé','Gaivota','Salva-vidas'] },
    { t: 'Acampamento', w: ['Barraca','Fogueira','Lanterna','Mochila','Saco de dormir','Trilha','Bússola','Mapa','Repelente','Cantil','Estrelas','Lago'] },
    { t: 'Esportes', w: ['Basquete','Tênis','Handebol','Surfe','Capoeira','Ciclismo','Boxe','Remo','Corrida','Futsal','Hipismo','Esgrima'] },
    { t: 'Parque de diversões', w: ['Montanha-russa','Roda-gigante','Carrossel','Bate-bate','Algodão-doce','Pipoca','Trem-fantasma','Chapéu mexicano','Tiro ao alvo','Pescaria','Ingresso','Fila'] }
  ]},
  { id: 'mundo', caminho: ['Territórios'], title: 'Mundo', color: '#2C7A76', ink: '#FFFFFF', capa: 'GLOBO', pages: [
    { t: 'Continentes', w: ['América','Europa','Ásia','África','Oceania','Antártida','Hemisfério','Equador','Meridiano','Trópico','Latitude','Longitude'] },
    { t: 'Oceanos e mares', w: ['Atlântico','Pacífico','Índico','Ártico','Mediterrâneo','Mar Vermelho','Mar Morto','Caribe','Corrente','Maré','Golfo','Estreito'] },
    { t: 'Maiores países', w: ['Rússia','Canadá','China','Estados Unidos','Brasil','Austrália','Índia','Argentina','Cazaquistão','Argélia','Congo','México'] },
    { t: 'Capitais do mundo', w: ['Lisboa','Paris','Roma','Londres','Madri','Berlim','Tóquio','Pequim','Cairo','Moscou','Otava','Buenos Aires'] },
    { t: 'Idiomas', w: ['Português','Inglês','Espanhol','Francês','Mandarim','Árabe','Hindi','Russo','Japonês','Alemão','Italiano','Coreano'] },
    { t: 'Moedas', w: ['Real','Dólar','Euro','Iene','Libra','Peso','Rublo','Rupia','Iuane','Franco','Coroa','Rande'] },
    { t: 'Maravilhas do mundo', w: ['Cristo Redentor','Machu Picchu','Coliseu','Petra','Taj Mahal','Chichén Itzá','Muralha da China','Pirâmides','Torre Eiffel','Acrópole','Alhambra','Angkor'] },
    { t: 'Montanhas e vulcões', w: ['Everest','Andes','Alpes','Himalaia','Kilimanjaro','Aconcágua','Vesúvio','Fuji','Etna','Pico da Neblina','Cordilheira','Cratera'] },
    { t: 'Rios do mundo', w: ['Nilo','Amazonas','Mississípi','Danúbio','Reno','Tâmisa','Sena','Ganges','Volga','Prata','Orinoco','Tejo'] },
    { t: 'Desertos e polos', w: ['Saara','Atacama','Gobi','Kalahari','Polo Norte','Polo Sul','Geleira','Duna','Oásis','Camelo','Pinguim','Urso-polar'] }
  ]},
  { id: 'america', caminho: ['Territórios', 'América'], title: 'América', color: '#B8452E', ink: '#FFFFFF', capa: 'ANDES', pages: [
    { t: 'América do Sul', w: ['Brasil','Argentina','Chile','Peru','Colômbia','Venezuela','Uruguai','Paraguai','Bolívia','Equador','Guiana','Suriname'] },
    { t: 'América Central e do Norte', w: ['México','Cuba','Canadá','Estados Unidos','Panamá','Costa Rica','Jamaica','Haiti','Guatemala','Honduras','Nicarágua','El Salvador'] },
    { t: 'Capitais', w: ['Brasília','Buenos Aires','Santiago','Lima','Bogotá','Caracas','Montevidéu','Assunção','La Paz','Quito','Cidade do México','Havana'] },
    { t: 'Paisagens', w: ['Andes','Patagônia','Amazônia','Grande Cânion','Cataratas','Atacama','Caribe','Galápagos','Niágara','Salar de Uyuni','Pampas','Geleiras'] },
    { t: 'Comidas típicas', w: ['Taco','Empanada','Ceviche','Arepa','Guacamole','Tortilha','Alfajor','Feijoada','Churrasco','Cachorro-quente','Torta de maçã','Panqueca'] },
    { t: 'Festas', w: ['Carnaval','Dia dos Mortos','Ação de Graças','Inti Raymi','Independência','Parintins','Festa junina','Dia das Bruxas','Desfile','Fogos','Fantasia','Procissão'] },
    { t: 'Ritmos e danças', w: ['Samba','Tango','Salsa','Merengue','Cúmbia','Mariachi','Rumba','Bachata','Forró','Bossa nova','Milonga','Frevo'] },
    { t: 'Animais da América', w: ['Onça','Lhama','Alpaca','Condor','Bisão','Puma','Tucano','Capivara','Águia','Jacaré','Preguiça','Urso'] },
    { t: 'Povos e história', w: ['Maias','Astecas','Incas','Tupi','Guarani','Indígenas','Colonização','Independência','Pirâmide','Templo','Ruínas','Caravela'] },
    { t: 'Esportes', w: ['Futebol','Beisebol','Basquete','Hóquei','Polo','Surfe','Rodeio','Vôlei','Boxe','Ciclismo','Tênis','Atletismo'] }
  ]},
  { id: 'brasil', caminho: ['Territórios', 'América', 'Brasil'], title: 'Brasil', color: '#1F7A3A', ink: '#FFFFFF', capa: 'SAMBA', pages: [
    { t: 'Símbolos nacionais', w: ['Bandeira','Hino','Brasão','Selo','Verde','Amarelo','Azul','Branco','Estrelas','Ordem e Progresso','Cruzeiro do Sul','Esfera'] },
    { t: 'Regiões', w: ['Norte','Nordeste','Centro-Oeste','Sudeste','Sul','Litoral','Sertão','Interior','Planalto','Serra','Fronteira','Capital'] },
    { t: 'Capitais', w: ['Brasília','Manaus','Belém','Salvador','Recife','Fortaleza','Vitória','Curitiba','Florianópolis','Goiânia','Natal','Porto Alegre'] },
    { t: 'Folclore', w: ['Saci','Curupira','Iara','Boitatá','Mula sem cabeça','Boto','Lobisomem','Cuca','Caipora','Boi-bumbá','Mapinguari','Vitória-régia'] },
    { t: 'Festas populares', w: ['Carnaval','Festa junina','Bumba meu boi','Círio de Nazaré','Parintins','Bonfim','Folia de Reis','Congada','Cavalhada','Festa do Divino','Iemanjá','Maracatu'] },
    { t: 'Culinária brasileira', w: ['Feijoada','Brigadeiro','Pão de queijo','Acarajé','Moqueca','Tapioca','Coxinha','Farofa','Pastel','Açaí','Churrasco','Cuscuz'] },
    { t: 'Biomas e paisagens', w: ['Amazônia','Pantanal','Cerrado','Caatinga','Pampa','Mata Atlântica','Lençóis','Chapada','Noronha','Iguaçu','Pão de Açúcar','Serra do Mar'] },
    { t: 'História do Brasil', w: ['Cabral','Caravela','Colônia','Império','República','Independência','Abolição','Dom Pedro','Princesa Isabel','Tiradentes','Ipiranga','Constituição'] },
    { t: 'Música brasileira', w: ['Samba','Bossa nova','Forró','Choro','MPB','Sertanejo','Axé','Frevo','Baião','Pagode','Maracatu','Carimbó'] },
    { t: 'Artesanato', w: ['Renda','Bordado','Cerâmica','Cestaria','Palha','Barro','Xilogravura','Cordel','Carranca','Capim dourado','Tear','Rede'] }
  ]},
  { id: 'europa', caminho: ['Territórios', 'Europa'], title: 'Europa', color: '#3D5A99', ink: '#FFFFFF', capa: 'ROMA', pages: [
    { t: 'Países da Europa', w: ['Portugal','Espanha','França','Itália','Alemanha','Inglaterra','Irlanda','Holanda','Bélgica','Suíça','Grécia','Polônia'] },
    { t: 'Capitais', w: ['Lisboa','Madri','Paris','Roma','Berlim','Londres','Dublin','Amsterdã','Bruxelas','Viena','Atenas','Varsóvia'] },
    { t: 'Monumentos', w: ['Torre Eiffel','Coliseu','Torre de Belém','Sagrada Família','Partenon','Torre de Pisa','Arco do Triunfo','Louvre','Vaticano','Notre-Dame','Alhambra','Muro de Berlim'] },
    { t: 'Comidas típicas', w: ['Pizza','Lasanha','Paella','Crepe','Fondue','Bacalhau','Pastel de nata','Salsicha','Risoto','Churros','Gulache','Queijo'] },
    { t: 'Festas e tradições', w: ['Tomatina','Santos Populares','Feira de Natal','Máscaras','Procissão','Sardinhada','Magusto','Gôndola','Tulipas','Moinhos','Tamancos','Gaita de foles'] },
    { t: 'Música e artes', w: ['Ópera','Fado','Flamenco','Valsa','Balé','Orquestra','Violino','Mozart','Beethoven','Picasso','Da Vinci','Van Gogh'] },
    { t: 'Paisagens', w: ['Alpes','Fiordes','Riviera','Toscana','Algarve','Mediterrâneo','Danúbio','Tâmisa','Lagos','Castelos','Vinhedos','Geleiras'] },
    { t: 'Esportes', w: ['Futebol','Automobilismo','Tênis','Esqui','Ciclismo','Rúgbi','Críquete','Handebol','Vôlei','Remo','Hóquei','Patinação'] },
    { t: 'Idiomas', w: ['Português','Espanhol','Francês','Italiano','Alemão','Inglês','Grego','Holandês','Polonês','Sueco','Russo','Irlandês'] },
    { t: 'Castelos e história', w: ['Castelo','Rei','Rainha','Cavaleiro','Armadura','Muralha','Torre','Império Romano','Navegações','Renascimento','Coroa','Trono'] }
  ]},
  { id: 'asia', caminho: ['Territórios', 'Ásia'], title: 'Ásia', color: '#8A3B7A', ink: '#FFFFFF', capa: 'TOQUIO', pages: [
    { t: 'Países da Ásia', w: ['China','Japão','Índia','Coreia do Sul','Tailândia','Vietnã','Indonésia','Filipinas','Turquia','Arábia Saudita','Israel','Mongólia'] },
    { t: 'Capitais', w: ['Pequim','Tóquio','Nova Délhi','Seul','Bancoque','Hanói','Jacarta','Manila','Ancara','Riad','Ulan Bator','Cabul'] },
    { t: 'Monumentos e lugares', w: ['Muralha da China','Taj Mahal','Monte Fuji','Cidade Proibida','Angkor','Templo','Pagode','Petra','Burj Khalifa','Terracota','Himalaia','Mar Morto'] },
    { t: 'Comidas típicas', w: ['Sushi','Lámen','Arroz','Caril','Rolinho','Tempurá','Chá verde','Molho de soja','Palitinhos','Homus','Missô','Tâmara'] },
    { t: 'Festas e tradições', w: ['Ano-Novo Chinês','Dragão','Lanterna','Diwali','Holi','Origami','Quimono','Cerejeira','Leque','Caligrafia','Meditação','Ramadã'] },
    { t: 'Animais da Ásia', w: ['Panda','Tigre','Elefante','Camelo','Orangotango','Dragão-de-komodo','Iaque','Pavão','Leopardo','Macaco','Naja','Grou'] },
    { t: 'Idiomas e escrita', w: ['Mandarim','Japonês','Coreano','Hindi','Árabe','Hebraico','Tailandês','Turco','Vietnamita','Persa','Ideograma','Alfabeto'] },
    { t: 'Paisagens', w: ['Everest','Gobi','Arrozal','Monções','Ilhas','Bambuzal','Ganges','Mar Cáspio','Estepe','Vulcão','Selva','Oásis'] },
    { t: 'Artes e esportes', w: ['Caratê','Judô','Kung fu','Taekwondo','Sumô','Críquete','Ioga','Mangá','Anime','Bonsai','Teatro de sombras','Xadrez'] },
    { t: 'Invenções', w: ['Papel','Pólvora','Bússola','Seda','Porcelana','Pipa','Chá','Macarrão','Ábaco','Xadrez','Zero','Algarismos'] }
  ]},
  { id: 'africa', caminho: ['Territórios', 'África'], title: 'África', color: '#C9862B', ink: '#1A1C2E', capa: 'SAFARI', pages: [
    { t: 'Países da África', w: ['Egito','Marrocos','Nigéria','Quênia','Etiópia','África do Sul','Angola','Moçambique','Cabo Verde','Gana','Senegal','Tanzânia'] },
    { t: 'Capitais', w: ['Cairo','Rabat','Abuja','Nairóbi','Adis Abeba','Pretória','Luanda','Maputo','Praia','Acra','Dacar','Dodoma'] },
    { t: 'Animais da savana', w: ['Leão','Elefante','Girafa','Zebra','Rinoceronte','Hipopótamo','Guepardo','Hiena','Gnu','Avestruz','Gorila','Suricato'] },
    { t: 'Paisagens', w: ['Saara','Savana','Kilimanjaro','Nilo','Delta','Oásis','Cataratas','Madagascar','Duna','Lago Vitória','Congo','Baobá'] },
    { t: 'Egito antigo', w: ['Pirâmide','Faraó','Múmia','Esfinge','Hieróglifo','Papiro','Nilo','Cleópatra','Tutancâmon','Sarcófago','Escaravelho','Obelisco'] },
    { t: 'Comidas típicas', w: ['Cuscuz','Tajine','Muamba','Funge','Calulu','Cachupa','Matapa','Falafel','Inhame','Mandioca','Banana-da-terra','Amendoim'] },
    { t: 'Música e dança', w: ['Semba','Kizomba','Kuduro','Marrabenta','Morna','Batuque','Tambor','Djembê','Coladeira','Kora','Ritmo','Roda'] },
    { t: 'Países de língua portuguesa', w: ['Angola','Moçambique','Cabo Verde','Guiné-Bissau','São Tomé','Príncipe','Português','Luanda','Maputo','Praia','Lusofonia','Metical'] },
    { t: 'Arte e cultura', w: ['Máscara','Tecido','Capulana','Turbante','Colar','Miçanga','Escultura','Madeira','Cestaria','Griô','Tranças','Pintura'] },
    { t: 'Safári', w: ['Safári','Jipe','Binóculo','Guia','Acampamento','Trilha','Fotografia','Reserva','Guarda-parque','Chapéu','Pegadas','Planície'] }
  ]},
  { id: 'oceania', caminho: ['Territórios', 'Oceania'], title: 'Oceania', color: '#1F8CA8', ink: '#FFFFFF', capa: 'SURFE', pages: [
    { t: 'Países da Oceania', w: ['Austrália','Nova Zelândia','Fiji','Samoa','Tonga','Papua-Nova Guiné','Vanuatu','Tuvalu','Palau','Nauru','Kiribati','Ilhas Salomão'] },
    { t: 'Cidades', w: ['Camberra','Sydney','Melbourne','Perth','Brisbane','Adelaide','Darwin','Hobart','Wellington','Auckland','Suva','Apia'] },
    { t: 'Animais da Oceania', w: ['Canguru','Coala','Ornitorrinco','Emu','Vombate','Equidna','Dingo','Quivi','Casuar','Crocodilo','Valabi','Cacatua'] },
    { t: 'Paisagens', w: ['Barreira de Coral','Deserto','Uluru','Fiordes','Vulcão','Atol','Laguna','Praia','Floresta','Gêiser','Ilhas','Montanhas'] },
    { t: 'Povos e culturas', w: ['Aborígenes','Maori','Haka','Didjeridu','Bumerangue','Tatuagem','Canoa','Polinésia','Melanésia','Micronésia','Pintura rupestre','Navegadores'] },
    { t: 'Mar e esportes', w: ['Surfe','Mergulho','Vela','Remo','Rúgbi','Críquete','Natação','Prancha','Onda','Tubarão','Recife','Iate'] },
    { t: 'Ilhas do Pacífico', w: ['Taiti','Havaí','Ilha de Páscoa','Bora Bora','Tasmânia','Nova Caledônia','Guam','Coqueiro','Palmeira','Areia branca','Lagoa','Cabana'] },
    { t: 'Comidas típicas', w: ['Pavlova','Torta de carne','Churrasco','Frutos do mar','Quiuí','Coco','Inhame','Taro','Abacaxi','Peixe','Batata-doce','Hangi'] },
    { t: 'Natureza e clima', w: ['Verão','Inverno','Seca','Monção','Ciclone','Maré','Coral','Algas','Cruzeiro do Sul','Eucalipto','Acácia','Samambaia'] },
    { t: 'Lugares famosos', w: ['Ópera de Sydney','Ponte','Moais','Farol','Parlamento','Museu','Catedral','Jardim Botânico','Aquário','Zoológico','Cais','Mirante'] }
  ]}
];
