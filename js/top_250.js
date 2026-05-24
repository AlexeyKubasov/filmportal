const list = document.querySelector(".top250_list");
const tabs = document.querySelectorAll(".top250_tab");
const pagNext_btn = document.querySelector(".top250_pag-next");
const pagText = document.querySelector(".top250_pag-text");
const pagLast_btn = document.querySelector(".top250_pag-last");

let movies = [];
let currentPage = 2;
let limitFilms = 10;
const view_films = 15;

async function getCollection(){
    list.innerHTML = `<div class="loader">Загрузка фильмов</div>`
    try{
    let allMovies = [];
    let page = 1;
    let hasMore = true;
    while (allMovies.length < 250 && hasMore){
        let res = await fetch(
                `https://kinopoiskapiunofficial.tech/api/v2.2/films/collections?type=TOP_POPULAR_ALL&page=${page}`, {
                    method: "GET",
                    headers: {
                'X-API-KEY': "fd319042-9fd9-442b-9454-4e85dec8d4b6",
                'Content-Type': 'application/json',
                }});
        if (!res.ok){
            throw new Error(`Ошибка ${res.status}`)
        };
        let data = await res.json();

        if (data.items && data.items.length > 0){
            allMovies = allMovies.concat(data.items)
            page ++;
        } else {
            hasMore = false;
        };

        if (page > 20){
            hasMore = false;
        }
    };

    movies = allMovies.slice(0,250).map((movie, index)=>{
        movie.topPosition = index + 1;
        return movie
    })

    lookMovies();
} catch(err){
        console.log(err)
    } 
}

// Получение фильмов с учетом лимита
function getMovies(){
    // return movies.slice(0, limitFilms);
    const startIndex = (currentPage - 1) * view_films;
    return movies.slice(startIndex, startIndex + view_films).slice(0, limitFilms);
}

// Отрисовка фильмов
function lookMovies(){
    const currentMoviesList = getMovies();
    // const totalPage = Math.ceil(currentMoviesList.length / view_films);
    const totalPage = Math.ceil(movies.slice(0, limitFilms).length / view_films);
    list.innerHTML = '';
    if (currentMoviesList === 0){
        list.innerHTML = `<div class="empty">Фильмы не найдены</div>`
    }

    currentMoviesList.forEach(film => {
        let card = document.createElement("article");
        card.className = film.topPosition <= 3 ? 'top250_card top250_card-top': "top250_card"
        let genre = film.genres && film.genres.length > 0 ? film.genres[0].genre : "Жанр не указан"
        card.innerHTML = `
        <div class="top250_card-num">${film.topPosition}</div>
        <img class = "top250_card-poster" src="${film.posterUrlPreview || 'img/noFilms.png'}">
        <div class = top250_card-content>
        <h2 class="top250_card-title">${film.nameRu || film.nameEn || "Неизвестно"}</h2>
        <p class="top250_card-genre">${genre}, ${film.year}</p>
        </div>
        <div class="top250_card-rating">${film.ratingKinopoisk || film.ratingImbd}</div>`
        card.addEventListener("click", ()=>{
            window.location.href = `movie.html?id=${film.kinopoiskId}`
        })

        list.appendChild(card)
    })
    updatePagination(totalPage);
}

function updatePagination(total_pages){
    pagText.textContent = `${currentPage} / ${total_pages}`;
    pagLast_btn.disabled = currentPage === 1;
    pagNext_btn.disabled = currentPage === total_pages;

    const pagination = document.querySelector(".top250_pagination");
    if (total_pages <= 1){
        pagination.style.display = "none";
    } else {
        pagination.style.display = "flex";
    }
}

function resetPage(){
    currentPage = 1;
    lookMovies()
}

// Обработчик кнопок выбора лимита
tabs.forEach(tab => {
    tab.addEventListener("click", () => {
        console.log(tab)
        tabs.forEach (t => {t.classList.remove("active")});
        tab.classList.add("active")
        limitFilms = parseInt(tab.dataset.limit);
        resetPage()
    })
})

pagLast_btn.addEventListener("click", ()=>{
    if (currentPage > 1){
        currentPage --;
        lookMovies()
    }
});

pagNext_btn.addEventListener("click", ()=> {
    const current = getMovies();
    const total = Math.ceil(current.length / view_films);
    if (currentPage < total){
        currentPage ++
        lookMovies();
    }
})

//getCollection()