const params = new URLSearchParams(window.location.search);
const movieId = params.get('id')
const starContainer = document.querySelector(".movie_detail-rating-stars");
// const API_KEY = "f71bbd10-0d3d-449d-ab6a-dab2a44051e9"
// Получение информации
async function movieInfo(ID){
    if (!movieId) return;
    try{
            const res = await fetch(
                    `https://kinopoiskapiunofficial.tech/api/v2.2/films/${ID}`, {
                        method: "GET",
                        headers: {
                'X-API-KEY': API_KEY,
                'Content-Type': 'application/json',
                }});
            if (!res.ok){
                throw new Error ("Возникла ошибка", res.status);
            };
            const data = await res.json();
            generateInfo(data)
        } catch(err) {
            console.log(err)
        }
}

// Отрисовка страницы
function generateInfo(movie){
    document.querySelector(".movie_detail-title").textContent = movie.nameRu || movie.nameEn || "Название неизвестно";
    document.querySelector(".movie_detail-poster").src = movie.posterUrl;
    document.querySelector(".movie_detail-description").textContent = movie.description;
    let mass_genre = [];
    if (!movie.genres){
        document.querySelector('.movie_detail-genre').textContent = "Жанры не найдены"
    } else {
        movie.genres.forEach(gen => {
            mass_genre.push(gen.genre)
        });
    };
    mass_genre.forEach(el => {
        document.querySelector('.movie_detail-genre').innerHTML += `<div class="genre">${el}</div>`
    })
    document.querySelector(".year").textContent = movie.year;
    document.querySelector(".country").textContent = movie.countries[0].country;
    document.querySelector(".timing").textContent = movie.filmLength +' мин'
    renderRating(movie.ratingKinopoisk);
    findActor(movieId)
}

// Генерация и отрисовка рейтинга
function renderRating(rating){
    let fill_star = Math.floor(rating);
    let empty_star = 10 - fill_star;
    for (let i=0; i<fill_star; i++){
        let star = document.createElement("img");
        star.classList.add("star"); 
        star.src = 'icons/star_fill.svg';
        starContainer.appendChild(star);
    };
    for (let i=0; i<empty_star; i++){
        let star_emp = document.createElement("img");
        star_emp.classList.add("star");
        star_emp.src = 'icons/star.svg';
        starContainer.appendChild(star_emp);
    }
    let text = document.createElement("p");
    text.classList.add("movie_detail-rating-text");
    text.textContent = rating + ' / 10';
    document.querySelector(".movie_detail-rating").appendChild(text);
}


// Генерация и отрисовка актера
async function findActor(ID) {
    let actors = [];
    if (!movieId) return;
    try{
        const res_actor = await fetch(
                `https://kinopoiskapiunofficial.tech/api/v1/staff?filmId=${ID}`, {
                    method: "GET",
                    headers: {
            'X-API-KEY': API_KEY,
            'Content-Type': 'application/json',
            }});
        if (!res_actor.ok){
            throw new Error ("Возникла ошибка", res.status);
        };
        const data_actor = await res_actor.json();
        data_actor.slice(0,15).forEach(pers => {
            if (pers.professionKey === 'ACTOR'){
                actors.push(pers)
            }
        });
        if (!actors){
            console.log("Aктеры не найдены")
        }
        actors.forEach(act => {
            document.querySelector('.movie_actors-list').innerHTML += `<li><a href="actors.html?filmId=${movieId}&actorId=${act.staffId}" class="movie_actors-item">${act.nameRu || act.nameEn}</a></li>`
        })
        } catch(err) {
            console.log(err)
        }
    
}

// Вызов функции для загрузки страницы
movieInfo(movieId)




