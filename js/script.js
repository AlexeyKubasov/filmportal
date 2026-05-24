// Загрузка фильмов
window.addEventListener("DOMContentLoaded", ()=>{
    let currentPage = 1;
    let totalPage = 0;
    const cardFilms = document.querySelector(".films_card-grid");
    const paginationNumber = document.querySelectorAll(".film_pagination_number");
    getFilms(currentPage)
    paginationNumber.forEach((number, index)=>{
        number.addEventListener("click", ()=>{
            paginationNumber.forEach(btn=>{
                btn.classList.remove("pag_active")
            })
            currentPage = index + 1;
            number.classList.add("pag_active")
            getFilms(currentPage)
        })
    });
    
    async function getFilms(page) {
        try{
            let res = await fetch(
                    `https://kinopoiskapiunofficial.tech/api/v2.2/films?order=RATING&type=FILM&ratingFrom=0&ratingTo=10&yearFrom=1000&yearTo=3000&page=${page}`, {
                        method: "GET",
                        headers: {
                'X-API-KEY': API_KEY,
                'Content-Type': 'application/json',
                }});
            if (!res.ok){
                throw new Error ("Возникла ошибка", res.status);
            };
            let data = await res.json();
            totalPage = data.totalPages;
            renderMovies(data.items);
        } catch(err) {
            console.log(err)
        }
    };

    // Отрисовка карточек фильмов
    function renderMovies(movies){
        cardFilms.innerHTML = '';
        movies.forEach(movie => {
            let div = document.createElement("div");
            div.classList.add("film_card");

            div.innerHTML = `
            <img class="film_card-img" src="${movie.posterUrlPreview}" onerror="this.onerror=null"; this.src="img/noFilms.png" alt="${movie.nameRu || movie.nameOriginal}">
            <div class="film_card-text">
                <h3 class="film_card-title">${movie.nameRu || movie.nameOriginal}</h3>
                <p class="film_card-year">${movie.year}, Рейтинг: ${movie.ratingKinopoisk}</p>
            </div>
                <a href="movie.html?id=${movie.kinopoiskId}" class="film_card-button">Перейти</a>
            `
            cardFilms.appendChild(div)
        });
    }
});