const filmes = [
    {
        nome: "Vingadores Guerra Infinita",
        descricao: "Os heróis enfrentam Thanos.",
        trailer: "https://www.youtube.com/watch?v=t_ULBP6V9bg"
    },
    {
        nome: "Vingadores Ultimato",
        descricao: "A batalha final contra Thanos.",
        trailer: "https://www.youtube.com/watch?v=g6ng8iy-l0U"
    },
    {
        nome: "Avatar",
        descricao: "Uma aventura incrível em Pandora.",
        trailer: "https://www.youtube.com/watch?v=5PSNL1qE6VY"
    },
    {
        nome: "Interestelar",
        descricao: "Uma viagem épica pelo espaço.",
        trailer: "https://youtu.be/i6avfCqKcQo?si=eLCDci008I7GFViT"
    },
    {
        nome: "Star Wars",
        descricao: "Uma aventura espetacular no espaço.",
        trailer: "https://youtu.be/Fk6luk32Ky4?si=BOBycasCawtmW_r8"
    },
    {
        nome: "Liga da Justiça",
        descricao: "Os grandes heróis se unem contra o mal.",
        trailer: "https://youtu.be/BZUm2lpPoKM?si=zL-Dlv4pg0EcGiHz"
    }
];

let indice = 0;

// =====================================================
// Uso de Date()
// =====================================================

function atualizarHora(){

    const agora = new Date();

    document.getElementById("hora").innerHTML =
        "Hora atual: " +
        agora.toLocaleTimeString();
}

// =====================================================
// Uso de setInterval()
// Atualiza automaticamente a hora
// =====================================================

setInterval(atualizarHora,1000);

atualizarHora();

const botao = document.getElementById("btnTrocar");
const nomeFilme = document.getElementById("nomeFilme");
const descricao = document.getElementById("descricao");
const card = document.getElementById("filmeCard");

// =====================================================
// addEventListener()
// Evento de mouse: click
// Manipulação de HTML
// =====================================================

botao.addEventListener("click",()=>{

    indice++;

    if(indice >= filmes.length){
        indice = 0;
    }

    nomeFilme.innerHTML = filmes[indice].nome;
    descricao.innerHTML = filmes[indice].descricao;

});

// =====================================================
// Evento do mouse: mouseover
// Manipulação de CSS
// =====================================================

card.addEventListener("mouseover",()=>{

    card.style.background = "#333";
    card.classList.add("animar");

});

// =====================================================
// Evento do mouse: mouseout
// Manipulação de CSS
// =====================================================

card.addEventListener("mouseout",()=>{

    card.style.background = "#222";
    card.classList.remove("animar");

});

const campo = document.getElementById("campoPesquisa");

// =====================================================
// Evento de foco: focus
// =====================================================

campo.addEventListener("focus",()=>{

    campo.style.border = "3px solid lime";

});

// =====================================================
// Evento de foco: blur
// =====================================================

campo.addEventListener("blur",()=>{

    campo.style.border = "2px solid gray";

});

// =========================================
// Pesquisa de filmes
// =========================================

const cards = document.querySelectorAll(".mini-card");

campo.addEventListener("keyup", () => {

    const pesquisa = campo.value.toLowerCase();

    cards.forEach(card => {

        const titulo = card.dataset.filme.toLowerCase();

        if(titulo.includes(pesquisa) && pesquisa !== ""){

            card.style.display = "block";
            card.classList.add("destaque");

        }else if(pesquisa === ""){

            card.style.display = "block";
            card.classList.remove("destaque");

        }else{

            card.style.display = "none";
        }
    });
});

// =====================================================
// Clique nos cards de filmes
// =====================================================

cards.forEach(card => {

    card.addEventListener("click", () => {

        const titulo = card.dataset.filme;

        const filmeSelecionado = filmes.find(
            filme => filme.nome === titulo
        );

        if(filmeSelecionado){

            // Manipulação de HTML
            nomeFilme.innerHTML = filmeSelecionado.nome;
            descricao.innerHTML = filmeSelecionado.descricao;

            // Abre trailer em nova aba
            window.open(
                filmeSelecionado.trailer,
                "_blank"
            );
        }

    });

});