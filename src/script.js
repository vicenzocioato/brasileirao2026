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

const aside = document.getElementById('aside')
const escudo = document.getElementById('escudo')
const label = document.getElementById('label')
const estadio = document.getElementById('estadio')
const fundo = document.getElementById('all')
const header = document.getElementById("header")

const form = document.getElementById("form")
const select = document.getElementById("times")

renderizar(0)

form.addEventListener("submit", function (e) {
    e.preventDefault()

    const indice = select.value
    renderizar(indice)
})

const colorThief = new ColorThief()


function renderizar(indice) {
    aside.innerText = times[indice].descricao
    escudo.src = times[indice].escudo
    estadio.src = times[indice].estadio
    label.innerText = times[indice].nomeEstadio

    if (escudo.complete) {
        aplicarCor()
    } else {
        escudo.onload = aplicarCor
    }
}


function aplicarCor() {
    header.style.backgroundColor="rgba(0, 0, 80, 0.9)"
    if (!escudo.naturalWidth) return

    const cor = colorThief.getColor(escudo)

    fundo.style.opacity = 0

    setTimeout(() => {
        fundo.style.background =
            `linear-gradient(135deg, rgb(${cor[0]},${cor[1]},${cor[2]}), #000)`
        fundo.style.opacity = 1
    }, 300)

    if (ehVermelho(cor)) {
    header.style.backgroundColor="black"
}
}

function ehVermelho(rgb) {
    const [r, g, b] = rgb

    return (
        r > 150 &&     
        r > g * 1.2 && 
        r > b * 1.2     
    )
}