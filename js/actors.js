// const API_KEY = '08be589b-92c3-4e1f-9981-7458dc063528';
const params = new URLSearchParams(window.location.search);
const movieId = params.get('filmId');

const actorsList = document.querySelector(".actors-list");
const modal = document.querySelector(".actor_modal")
const modalClose = document.querySelector(".actor_modal-close");

// Получение актеров
async function getActor(filmId) {
    try{
    const res = await fetch(
                `https://kinopoiskapiunofficial.tech/api/v1/staff?filmId=${filmId}`, {
                    method: "GET",
                    headers: {
            'X-API-KEY': API_KEY,
            'Content-Type': 'application/json',
            }});
    if (!res.ok){
        throw new Error("Возникла ошибка", res.status)
    };
    const data = await res.json();
    const actors = data.filter(act => act.professionKey==="ACTOR")
    renderActors(actors)
} catch(err){
        console.log(err)
    }
}

// Отображение актеров
function renderActors(actors){
    actorsList.innerHTML = '';
    actors.forEach(pers => {
        let card = document.createElement("div");
        card.classList.add("actor_card");
        card.dataset.id = pers.staffId;
        card.innerHTML = `
        <img src="${pers.posterUrl || 'img/noFilms.png'}" alt="Постера нет" class="actor_card-poster">
        <h3 class="actor_card-name">${pers.nameRu || pers.nameEn || "Имя неизвестно "}</h3>`
        card.addEventListener("click", () => actorInfo(pers.staffId));
        actorsList.appendChild(card)
    });
};


async function actorInfo(actorId) {
    modal.classList.add("active");
    try{
        const res = await fetch(
                `https://kinopoiskapiunofficial.tech/api/v1/staff/${actorId}`, {
                    method: "GET",
                    headers: {
            'X-API-KEY': API_KEY,
            'Content-Type': 'application/json',
            }});
    if (!res.ok){
        throw new Error("Возникла ошибка", res.status)
    };
    const actor = await res.json();
    
    const name = actor.nameRu || actor.nameEn;
    const photo = actor.posterUrl;
    const birthday = actor.birthday || "-";
    const birthplace = actor.birthplace || "-";
    const bio = actor.facts && actor.length > 0 ? actor.facts.join(""): "-";

    document.querySelector(".actor_modal-name").textContent = name;
    document.querySelector(".actor_modal-birthday").textContent = birthday;
    document.querySelector(".actor_modal-birthplace").textContent = birthplace;
    document.querySelector(".actor_modal-biography").textContent = bio;
    document.querySelector(".actor_modal-photo").src = photo||"img/noFilms.png";
    const filmsList = document.querySelector(".actor_modal-films");
    if (actor.films.length > 0){
        actor.films.slice(0,15).forEach(film => {
            let li = document.createElement("li");
            li.classList.add("actor_modal-films-item");
            li.innerHTML = `
            <a href="movie.html?id=${film.filmId}">${film.nameRu || film.nameEn}</a>`;
            filmsList.appendChild(li)
        })};
    
    } catch(err){
        console.log(err)
    }
}

modalClose.addEventListener("click", ()=>{
    modal.classList.remove("active")
})


getActor(movieId)