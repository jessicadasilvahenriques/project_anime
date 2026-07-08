
const body = document.body;

// HEADER

const header = document.createElement("header");
const titulo = document.createElement("h1");

titulo.textContent = "Top Anime";

header.appendChild(titulo);
body.appendChild(header);

// MAIN

const main = document.createElement("main");

const lista = document.createElement("div");
lista.className = "lista";

const painel = document.createElement("aside");
painel.className = "painel";

main.append(lista);
main.append(painel);

body.appendChild(main);

// FOOTER

const footer = document.createElement("footer");
const ano = new Date().getFullYear();

footer.textContent = `© ${ano} Jessica Henriques`;

body.appendChild(footer);


//***** FUNÇÕES PRINCIPAIS *****//

// =========================
// LIGAR À API
// =========================

const mostrarDadosAnime = async () => {

    try {

        const response = await fetch("https://api.jikan.moe/v4/top/anime");
        const data = await response.json();

        mostrarAnimes(data.data);

    } catch (erro) {

        console.log("Erro ao obter dados:", erro);

    }

};

mostrarDadosAnime();

// =========================
// MOSTRAR ANIMES
// =========================

const mostrarAnimes = (animes) => {

    lista.innerHTML = "";

    animes
        .filter(anime => anime.score > 9) //Score superior a 9
        .forEach(anime => {

            const card = document.createElement("div");
            card.className = "card";

            const imagem = document.createElement("img");
            imagem.src = anime.images.jpg.image_url;

            const nome = document.createElement("h2");
            nome.textContent = anime.title;

            card.append(imagem, nome);


            // Adicionar evento de clique para mostrar detalhes do anime no painel lateral

            card.addEventListener("click", () => {

                mostrarDetalhesAnime(anime);

            });

            lista.appendChild(card);

        });

};

// =========================
// MOSTRAR DETALHES
// =========================

const mostrarDetalhesAnime = (anime) => {

    painel.innerHTML = "";

    painel.classList.add("ativo");

    const imagem = document.createElement("img");
    imagem.src = anime.images.jpg.large_image_url;

    const nome = document.createElement("h2");
    nome.textContent = anime.title;

    const rating = document.createElement("p");
    rating.textContent = `Rating: ${anime.rating}`;

    const score = document.createElement("p");
    score.textContent = `Score: ${anime.score}`;

    const dataLancamento = document.createElement("p");
    dataLancamento.textContent = `Lançamento: ${anime.aired.from.substring(0,10)}`;

    const episodios = document.createElement("p");
    episodios.textContent = `Episódios: ${anime.episodes}`;

    const estado = document.createElement("p");
    estado.textContent = `Estado: ${anime.status}`;

    const genero = document.createElement("p");
    genero.textContent = `Géneros: ${anime.genres.map(g => g.name).join(", ")}`;

    const sinopse = document.createElement("p");
    sinopse.textContent = anime.synopsis;

    painel.append(
        imagem,
        nome,
        rating,
        score,
        dataLancamento,
        episodios,
        estado,
        genero,
        sinopse
    );

};