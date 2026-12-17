const times = [
    {
        nome: "Campeonato Brasileiro Série A",
        escudo: "img/taca.png",
        descricao: "O Campeonato Brasileiro Série A é a principal competição de futebol do Brasil. Organizado pela Confederação Brasileira de Futebol (CBF), reúne os melhores clubes do país em um sistema de pontos corridos, consagrando o campeão nacional ao final da temporada.",
        estadio: null,
        nomeEstadio: null,
    },
    {
        nome: "Athletico Paranaense",
        escudo: "img/cap.png",
        descricao: "O Club Athletico Paranaense, de Curitiba, é conhecido por sua gestão inovadora e estilo de jogo dinâmico. Fundado em 1924, o Furacão já colecionou títulos nacionais e tem forte presença no cenário brasileiro. Sua casa é a Arena da Baixada, um dos estádios mais modernos do país.",
        estadio: "img/arenadabaixada.webp",
        nomeEstadio: "Arena da Baixada",
    },
    {
        nome: "Atlético Mineiro",
        escudo: "img/Atlético Mineiro.png",
        descricao: "O Clube Atlético Mineiro, com sede em Belo Horizonte, é um dos clubes mais tradicionais de Minas Gerais. Fundado em 1908, o Galo tem título da Libertadores e muitos campeonatos nacionais. Sua torcida apaixonada e a Arena MRV são marcas registradas do clube.",
        estadio: "img/arenamrv.jpeg",
        nomeEstadio: "Arena MRV",
    },
    {
        nome: "Bahia",
        escudo: "img/Bahia.png",
        descricao: "O Esporte Clube Bahia é um dos maiores representantes do futebol nordestino, fundado em 1931 em Salvador. Conhecido por sua torcida fervorosa e história de conquistas, o Bahia disputa seus jogos na Arena Fonte Nova, buscando se afirmar constantemente na elite brasileira.",
        estadio: "img/fontenova.jpg",
        nomeEstadio: "Arena Fonte Nova",
    },
    {
        nome: "Botafogo",
        escudo: "img/Botafogo.png",
        descricao: "O Botafogo de Futebol e Regatas, fundado em 1904 no Rio de Janeiro, tem tradição e grandes ídolos em sua história. Com conquistas importantes e presença constante na elite, o clube joga no Estádio Nilton Santos e é lembrado por seus momentos clássicos no futebol brasileiro.",
        estadio: "img/niltonsantos.jpg",
        nomeEstadio: "Estádio Nilton Santos",
    },
    {
        nome: "Bragantino",
        escudo: "img/bragantino.png",
        descricao: "O Red Bull Bragantino, de Bragança Paulista, é um projeto moderno que vem ganhando destaque no cenário nacional. Com foco em desenvolvimento e competitividade, o clube apresenta futebol ofensivo e vem consolidando sua presença entre os grandes do Brasil.",
        estadio: "img/nabiabichedid.png",
        nomeEstadio: "Estádio Nabi Abi Chedid",
    },
    {
        nome: "Chapecoense",
        escudo: "img/chapecoense.png",
        descricao: "A Associação Chapecoense de Futebol, mais conhecida como Chapecoense, representa a cidade de Chapecó. Fundado em 1973, o clube se tornou símbolo de superação e paixão após episódios marcantes. Na Série A de 2026, a Chape busca reafirmar sua força na elite.",
        estadio: "img/arenaconda.webp",
        nomeEstadio: "Arena Condá",
    },
    {
        nome: "Corinthians",
        escudo: "img/Corinthians.png",
        descricao: "O Sport Club Corinthians Paulista, de São Paulo, é um dos clubes com maior torcida do país. Fundado em 1910, o Timão tem conquistas históricas no futebol nacional e internacional. Seus jogos são na Neo Química Arena, onde a torcida cria um ambiente eletrizante.",
        estadio: "img/neoquimicaarena.jpg",
        nomeEstadio: "Neo Química Arena",
    },
    {
        nome: "Coritiba",
        escudo: "img/coritiba.png",
        descricao: "O Coritiba Foot Ball Club, tradicional clube de Curitiba, tem história centenária desde 1909. Conhecido como Coxa, o clube desfruta de grande apoio local e busca consolidar sua presença na elite após o acesso. O Couto Pereira é seu estádio histórico.",
        estadio: "img/coutopereira.jpeg",
        nomeEstadio: "Estádio Couto Pereira",
    },
    {
        nome: "Cruzeiro",
        escudo: "img/Cruzeiro.png",
        descricao: "O Cruzeiro Esporte Clube, de Belo Horizonte, é um dos clubes mais vitoriosos do Brasil, com títulos nacionais e continentais. Fundado em 1921, o time joga no Mineirão, um dos palcos mais emblemáticos do futebol brasileiro.",
        estadio: "img/mineirao.webp",
        nomeEstadio: "Mineirão",
    },
    {
        nome: "Flamengo",
        escudo: "img/Flamengo.png",
        descricao: "O Clube de Regatas do Flamengo, do Rio de Janeiro, é um dos maiores clubes do Brasil e do mundo em número de torcedores. Fundado em 1895, o Flamengo coleciona títulos nacionais e internacionais. Atua no Maracanã, palco de momentos históricos.",
        estadio: "img/maracana.webp",
        nomeEstadio: "Maracanã",
    },
    {
        nome: "Fluminense",
        escudo: "img/fluminense.png",
        descricao: "O Fluminense Football Club, tradicional clube carioca fundado em 1902, é conhecido por sua história recheada de grandes conquistas e talentos. No Brasileirão de 2026, o tricolor busca mais sucesso atuando no icônico Maracanã.",
        estadio: "img/maracana.webp",
        nomeEstadio: "Maracanã",
    },
    {
        nome: "Grêmio",
        escudo: "img/gremio.png",
        descricao: "O Grêmio Foot-Ball Porto Alegrense é um dos clubes mais tradicionais e vitoriosos do futebol brasileiro. Fundado em 1903 em Porto Alegre, o tricolor gaúcho acumula títulos importantes, incluindo Libertadores e Copa do Brasil. Sua casa é a Arena do Grêmio.",
        estadio: "img/arenagremio.webp",
        nomeEstadio: "Arena do Grêmio",
    },
    {
        nome: "Internacional",
        escudo: "img/inter.png",
        descricao: "O Sport Club Internacional, fundado em 1909 em Porto Alegre, tem forte tradição no futebol brasileiro e internacional. Com títulos importantes e torcida apaixonada, o clube joga no Beira-Rio, onde busca mais conquistas.",
        estadio: "img/arenainter.png",
        nomeEstadio: "Estádio Beira-Rio",
    },
    {
        nome: "Mirassol",
        escudo: "img/Mirassol.png",
        descricao: "O Mirassol Futebol Clube, de São José do Rio Preto, alcançou destaque ao subir para a elite do futebol nacional. Fundado em 1925, o clube vem consolidando sua presença na Série A, representando o interior paulista com garra e determinação.",
        estadio: "img/maiao.avif",
        nomeEstadio: "Estádio José Maria de Campos Maia",
    },
    {
        nome: "Palmeiras",
        escudo: "img/palmeiras.png",
        descricao: "A Sociedade Esportiva Palmeiras, de São Paulo, é uma das potências do futebol brasileiro. Fundado em 1914, o clube soma inúmeros títulos nacionais e internacionais. O Allianz Parque é sua casa, conhecida pela atmosfera intensa nos dias de jogo.",
        estadio: "img/allianz.webp",
        nomeEstadio: "Allianz Parque",
    },
    {
        nome: "Remo",
        escudo: "img/Remo.png",
        descricao: "O Clube do Remo, tradicional time de Belém, retorna à elite do futebol brasileiro após décadas. Fundado em 1905, o Leão Azul representa o norte do país e busca escrever novos capítulos na Série A em 2026.",
        estadio: "img/mangueirao.webp",
        nomeEstadio: "Estádio Mangueirão",
    },
    {
        nome: "Santos",
        escudo: "img/Santos.png",
        descricao: "O Santos Futebol Clube, de Santos, é um clube histórico mundialmente conhecido por revelar craques como Pelé. Fundado em 1912, o Peixe tem tradição e conquistas e joga na Vila Belmiro, seu estádio tradicional à beira-mar.",
        estadio: "img/vilabelmiro.jpeg",
        nomeEstadio: "Vila Belmiro",
    },
    {
        nome: "São Paulo",
        escudo: "img/spfc.png",
        descricao: "O São Paulo Futebol Clube é um dos maiores clubes do Brasil, com rica história de conquistas nacionais e internacionais. Fundado em 1930, o tricolor paulista atua no Morumbi, palco de grandes jogos.",
        estadio: "img/morumbi.jpg",
        nomeEstadio: "Estádio do Morumbi",
    },
    {
        nome: "Vasco",
        escudo: "img/vasco.png",
        descricao: "O Club de Regatas Vasco da Gama, fundado em 1898 no Rio de Janeiro, carrega tradição histórica e uma torcida apaixonada. Com títulos importantes, o clube busca brilhar novamente na elite nacional.",
        estadio: "img/saojanuario.webp",
        nomeEstadio: "São Januário",
    },
    {
        nome: "Vitória",
        escudo: "img/Vitória.png",
        descricao: "O Esporte Clube Vitória, de Salvador, é um clube tradicional do futebol baiano. Fundado em 1899, o Leão Rubro-Negro busca consolidar sua presença na elite em 2026 depois de campanhas sólidas nas últimas temporadas.",
        estadio: "img/barradao.jpeg",
        nomeEstadio: "Estádio Barradão",
    }
]


const tabela = [[10, 82], [15, 75], [9, 72], [11, 63], [3, 60], [1, 58], [17, 56], [5, 53], [19, 53], [2, 52], [18, 49], [7, 47], [8, 47], [20, 44], [12, 44], [14, 44], [4, 43], [13, 41], [16, 32], [6, 25]]

const plantel = {
    1: {
        ref: "lista parcial", tecnico: "Odair Hellmann",
        goleiros: ["Mycael", "Santos", "Matheus Soares"],
        defensores: ["Aguirre", "Arthur Dias", "Léo", "Terán", "Benavídez", "Esquivel", "Gilberto", "Léo Derik", "Dantas"],
        meias: ["João Cruz", "Zapelli", "Jadson", "Portilla", "Raul", "Dudu", "Riquelme", "Luiz Gustavo"],
        atacantes: ["Viveros", "Mendoza", "Leozinho", "Julimar", "Luiz Fernando", "Kerwin Vargas", "Jorge Rivaldo"]
    },
    2: {
        ref: "lista parcial", tecnico: "Eduardo Dominguez",
        goleiros: [],
        defensores: ["Léo Duarte"],
        meias: ["Bernard", "Cuello"],
        atacantes: []
    },
    3: {
        ref: "lista parcial", tecnico: "Rogerio Ceni",
        goleiros: ["Guido Herrera"],
        defensores: ["Luciano Juba", "Marco Moreno"],
        meias: ["Éverton Ribeiro", "Rodrigo Nestor"],
        atacantes: ["Alejo Véliz", "Cristian Olivera"]
    },
    4: {
        ref: "lista parcial", tecnico: "Tite",
        goleiros: ["Gabriel Batista", "Warleson"],
        defensores: ["Alex Telles", "Paulinho", "Lucas Monzón"],
        meias: ["Danilo"],
        atacantes: []
    },
    5: {
        ref: "lista parcial", tecnico: "Wagner Mancini",
        goleiros: [],
        defensores: [],
        meias: ["Mosquera"],
        atacantes: ["Eduardo Sasha", "Fernando", "Lucas Barbosa"]
    },
    6: {
        ref: "lista parcial", tecnico: "Vinicius Bergantin",
        goleiros: ["Aurélio"],
        defensores: ["Kauan", "Caetano", "Doma"],
        meias: ["David", "Carvalho", "Max", "Heitor", "Fernando"],
        atacantes: ["Túlio", "Giovanni Augusto"]
    },
    7: {
        ref: "lista parcial", tecnico: "Clarence Seedorf",
        goleiros: ["Hugo Souza"],
        defensores: [],
        meias: ["Rodrigo Garro", "Vitinho"],
        atacantes: ["Yuri Alberto", "Memphis Depay", "Kayke César"]
    },
    8: {
        ref: "lista parcial", tecnico: "Fernando Seabra",
        goleiros: [],
        defensores: [],
        meias: ["Josué"],
        atacantes: ["Bruno Lopes", "Pedro Rocha"]
    },
    9: {
        ref: "lista parcial", tecnico: "Tite",
        goleiros: [],
        defensores: ["Gabriel Rojas"],
        meias: ["Matheus Pereira", "Arroyo"],
        atacantes: ["Kaio Jorge", "Gabriel Pec", "Bruno Rodrigues"]
    },
    10: {
        ref: "lista parcial", tecnico: "Leonardo Jardim",
        goleiros: ["Rossi"],
        defensores: ["Emerson Royal", "Léo Ortiz", "Vitão", "Ayrton Lucas", "Léo Pereira", "Varela"],
        meias: ["Pulgar", "Paquetá", "Carrascal", "Jorginho", "Evertton Araújo", "Arrascaeta"],
        atacantes: ["Pedro", "Samuel Lino", "Luiz Araújo", "Bruno Henrique"]
    },
    11: {
        ref: "lista parcial", tecnico: "Marcão",
        goleiros: ["Fábio", "Marcelo Pitaluga", "Vitor Eudes"],
        defensores: ["Thiago Silva", "Ignácio", "Freytes", "Guga", "Samuel Xavier", "Renê", "Guilherme Arana"],
        meias: ["Martinelli", "Hércules", "Nonato", "Paulo Henrique Ganso", "Lucho Acosta"],
        atacantes: ["Hulk", "Germán Cano", "Canobbio", "Savarino", "Soteldo", "Kevin Serna", "John Kennedy"]
    },
    12: {
        ref: "lista parcial", tecnico: "Grêmio",
        goleiros: ["Weverton", "Gabriel Grando", "Thiago Stallbaum", "Gabriel Menegon"],
        defensores: ["Kannemann", "Fabián Balbuena", "Gustavo Martins", "Erick Noriega", "Marcos Rocha", "Marlon", "Caio Paulista"],
        meias: ["Villasanti", "Juan Nardoni", "Dodi", "Willian", "Tetê", "Francis Amuzu", "Danilo"],
        atacantes: ["Carlos Vinícius", "Martin Braithwaite", "Cristian Pavón"]
    },
    13: {
        ref: "lista parcial", tecnico: "Eduardo Baptista",
        goleiros: ["Sergio Rochet", "Anthoni", "Matheus Cunha", "Kauan"],
        defensores: ["Mercado", "Guillermo Maripán", "Juninho", "Ronaldo", "Aguirre", "Bernabei"],
        meias: ["Alan Patrick", "Villagra", "Thiago Maia"],
        atacantes: ["Alerrandro", "Johan Carbonero", "Vitinho"]
    },
    14: {
        ref: "lista parcial", tecnico: "Rafael Guanaes",
        goleiros: [],
        defensores: ["Igor Formiga", "Reinaldo"],
        meias: [],
        atacantes: []
    },
    15: {
        ref: "lista parcial", tecnico: "Abel Ferreira",
        goleiros: ["Carlos Miguel", "Marcelo Lomba", "Bruno Bertinato"],
        defensores: ["Gustavo Gómez", "Murilo", "Bruno Fuchs", "Alexander Barboza", "Benedetti", "Giay", "Khellven", "Piquerez", "Jefté", "Arthur"],
        meias: ["Marlon Freitas", "Andreas Pereira", "Mauricio", "Felipe Anderson", "Lucas Evangelista", "Emiliano Martínez", "Larson"],
        atacantes: ["Vitor Roque", "Flaco López", "Jhon Arias", "Paulinho", "Ramón Sosa"]
    },
    16: {
        ref: "lista parcial", tecnico: "Juan Carlos Osorio",
        goleiros: [],
        defensores: ["Matheus Felipe", "Zé Ivaldo"],
        meias: ["Edson Fernando"],
        atacantes: ["Jajá"]
    },
    17: {
        ref: "lista parcial", tecnico: "Cuca",
        goleiros: [],
        defensores: [],
        meias: ["Neymar"],
        atacantes: ["Gabigol"]
    },
    18: {
        ref: "lista parcial", tecnico: "Dorival",
        goleiros: [],
        defensores: [],
        meias: [],
        atacantes: ["Jonathan Calleri", "Luciano"]
    },
    19: {
        ref: "lista parcial", tecnico: "Pedro Emanuel",
        goleiros: ["Léo Jardim"],
        defensores: ["Carlos Cuesta", "Robert Renan", "Lucas Piton", "Puma Rodríguez", "Paulinho"],
        meias: ["Tchê Tchê", "Jair", "Johan Rojas", "Nuno Moreira", "Barros", "Adson", "David"],
        atacantes: ["Andrés Gómez", "Spinelli"]
    },
    20: {
        ref: "lista parcial", tecnico: "Jair Ventura",
        goleiros: [],
        defensores: ["Brítez", "Fabiano Souza"],
        meias: ["Walace", "Pochettino", "Erick"],
        atacantes: ["Renê"]
    }
}

function zona(pos) {
    if (pos <= 5) return ["Libertadores", "lib"]
    if (pos <= 7) return ["Pré-Libertadores", "pre"]
    if (pos <= 13) return ["Sul-Americana", "sul"]
    if (pos <= 16) return ["Série A", ""]
    return ["Série B", "reb"]
}

const $ = id => document.getElementById(id)
const select = $("times")
const colorThief = typeof ColorThief !== "undefined" ? new ColorThief() : null

times.forEach((t, i) => select.add(new Option(i === 0 ? "Campeonato Brasileiro" : t.nome, i)))
select.addEventListener("change", () => renderizar(select.value))

montarTabela()
montarEscudos()
renderizar(0)

function renderizar(i) {
    i = Number(i)
    const t = times[i]
    select.value = i
    $("nome").innerText = t.nome
    $("descricao").innerText = t.descricao
    $("escudo").src = t.escudo
    $("escudo").alt = "Escudo " + t.nome

    const pos = tabela.findIndex(l => l[0] === i) + 1
    const campeonato = i === 0
    if (campeonato) {
        $("pos").innerText = "1º"; $("posLabel").innerText = "campeão"
        $("pts").innerText = "Flamengo · 82"; $("situacao").innerText = "20 clubes"
        document.querySelector(".stat small").innerText = "título"
    } else {
        $("pos").innerText = pos + "º"; $("posLabel").innerText = "lugar"
        $("pts").innerText = tabela[pos - 1][1]
        $("situacao").innerText = zona(pos)[0]
        document.querySelector(".stat small").innerText = "pontos"
    }

    // Estádio
    const temEstadio = !!t.estadio
    $("std").hidden = !temEstadio
    if (temEstadio) { $("estadio").src = t.estadio; $("estadio").alt = t.nomeEstadio; $("label").innerText = t.nomeEstadio }

    montarPlantel(i)
    document.querySelectorAll("#escudos button").forEach(b => b.classList.toggle("on", Number(b.dataset.i) === i))
    document.querySelector(".hero").style.setProperty("--foto", temEstadio ? `url("${t.estadio}")` : "none")
    if (!campeonato) {
        const pts = tabela[pos - 1][1]
        contar($("pts"), pts)
        $("barra").style.width = Math.round(pts / 82 * 100) + "%"
        $("barraTxt").innerText = pos === 1 ? "Campeão da temporada" : (82 - pts) + " pontos atrás do campeão"
    } else { $("barra").style.width = "100%"; $("barraTxt").innerText = "Flamengo foi campeão com 82 pontos" }
    document.querySelectorAll("#tabela tr").forEach(tr => tr.classList.toggle("sel", Number(tr.dataset.i) === i))

    if ($("escudo").complete) aplicarCor(); else $("escudo").onload = aplicarCor
}

function montarPlantel(i) {
    const p = plantel[i], box = $("grupos")
    $("tecnico").innerText = p ? "Técnico: " + p.tecnico : ""
    $("escInfo").innerText = p ? p.ref : ""
    if (!p) {
        box.innerHTML = `<p class="vazio">${i === 0 ? "Escolha um clube para ver o plantel." : "Plantel ainda não cadastrado para este clube."}</p>`
        return
    }
    box.innerHTML = [["Goleiros", "goleiros"], ["Defensores", "defensores"], ["Meio-campistas", "meias"], ["Atacantes", "atacantes"]]
        .map(([t, k]) => `<div class="grp"><h3>${t}<span>${p[k].length}</span></h3><ul>${p[k].map(n => `<li>${n}</li>`).join("")}</ul></div>`).join("")
}

function contar(el, ate) {
    const ini = performance.now()
        ; (function f(t) {
            const k = Math.min((t - ini) / 700, 1)
            el.innerText = Math.round(ate * (1 - Math.pow(1 - k, 3)))
            if (k < 1) requestAnimationFrame(f)
        })(ini)
}

function montarEscudos() {
    $("escudos").innerHTML = times.map((t, i) => i ? `<button type="button" data-i="${i}" title="${t.nome}"><img src="${t.escudo}" alt="${t.nome}"></button>` : "").join("")
    $("escudos").onclick = e => { const b = e.target.closest("button"); if (b) renderizar(b.dataset.i) }
}

function montarTabela() {
    $("tabela").innerHTML = tabela.map(([idx, pts], n) => {
        const [, cls] = zona(n + 1)
        return `<tr data-i="${idx}" tabindex="0" class="${cls}">
            <td>${n + 1}º</td><td><img src="${times[idx].escudo}" alt="">${times[idx].nome}</td><td>${pts}</td></tr>`
    }).join("")
    document.querySelectorAll("#tabela tr").forEach(tr => {
        const ir = () => { renderizar(tr.dataset.i); window.scrollTo({ top: 0, behavior: "smooth" }) }
        tr.addEventListener("click", ir)
        tr.addEventListener("keydown", e => { if (e.key === "Enter") ir() })
    })
}

// A cor do escudo só destaca detalhes (borda, número, glow), nunca o fundo da página
function aplicarCor() {
    let cor = [255, 217, 0]
    try { if (colorThief && $("escudo").naturalWidth) cor = colorThief.getColor($("escudo")) } catch (e) { }
    const lum = 0.299 * cor[0] + 0.587 * cor[1] + 0.114 * cor[2]
    if (lum < 110) cor = cor.map(c => Math.round(c + (255 - c) * 0.55)) // clareia cores escuras
    document.documentElement.style.setProperty("--accent", `rgb(${cor})`)
}