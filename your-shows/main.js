const moviesContainer = document.getElementById('moviesContainer');
const searchInput = document.getElementById('searchInput');
const ratingFilter = document.getElementById('ratingFilter');
const sortMovies = document.getElementById('sortMovies');
const themeBtn = document.getElementById('themeBtn');
const showFavorites = document.getElementById('showFavorites');



let favorites = [];
let dataResponse = [];

async function getMovies() {

    try {
        moviesContainer.textContent = 'Loading movies... ⏳'
        
        const responseMovies = await fetch ('https://api.tvmaze.com/shows')

        const data = await responseMovies.json();

        dataResponse = data

        moviesContainer.textContent = '';

        displayMovies(dataResponse)
    }

    catch (error) {
        moviesContainer.textContent = 'Something went wrong 😕 Please try again later.'
    }
}
loadFavorites()
getMovies()

/*display movies */
function displayMovies(movies) {

    movies.forEach(movie => {

            /*container */
            const box = document.createElement('div');
            box.classList.add('box')

            /*title */
            const title = document.createElement('h2');
            title.textContent = movie.name
            title.classList.add('title')

            /*image */
            const img = document.createElement('img');
            img.classList.add('img')
            if (movie.image) {
                img.src = movie.image.medium
                img.alt = movie.name
            } else {
                img.alt = 'No image found'
            }
            

            /*rating */
            const rating = document.createElement('p');
            if (movie.rating.average !== null) {
                rating.textContent = `⭐ ${movie.rating.average}`;
            } else {
                rating.textContent = '⭐ No rating found';
            }

            /*genres*/
            const genres = document.createElement('p');
            genres.textContent = `Genres: ${movie.genres}`;
            genres.classList.add('genres')

            /*language*/
            const language = document.createElement('p');
            language.textContent = `Language: ${movie.language}`;
            language.classList.add('language');

            /*status*/
            const status = document.createElement('p');
            status.textContent = `Status: ${movie.status}`;
            status.classList.add('status');

            /*summary */
            const summary = document.createElement('h3');
            summary.textContent = `Summary: ${movie.summary}`;
            summary.classList.add('summary')

            /*detail button*/
            const details = document.createElement('button');
            details.textContent = 'View Details';
            details.classList.add('details');

            const detailsContainer = document.createElement('div');
            detailsContainer.classList.add('detailsContainer');
            detailsContainer.style.display = 'none'
             
            details.addEventListener('click', () => {

                if (detailsContainer.style.display === 'none') {
              
                    detailsContainer.style.display = 'block';

                    details.textContent = 'Hide Details';

                } else {

                    detailsContainer.style.display = 'none';

                    details.textContent = 'View Details';
                    
                }

            })

            //favorite movies
           const favoriteBtn = document.createElement('button');
           favoriteBtn.classList.add('favoriteBtn')

           const isFavorite = favorites.some(item => item.id === movie.id);

           if (isFavorite) {
                favoriteBtn.textContent = '❤️ Favorited';
            } else {
                favoriteBtn.textContent = '🤍 Favorite';
            }

            favoriteBtn.addEventListener('click', () => {

            toggleFavorite(movie);

            const isFavorite = favorites.some(item => item.id === movie.id);

            if (isFavorite) {
                favoriteBtn.textContent = '❤️ Favorited';
            } else {
               favoriteBtn.textContent = '🤍 Favorite';
            }

            });

                detailsContainer.appendChild(genres);
                detailsContainer.appendChild(language);
                detailsContainer.appendChild(status);
                detailsContainer.appendChild(summary);


            box.appendChild(img);
            box.appendChild(title);
            box.appendChild(rating);
            box.appendChild(favoriteBtn);
            box.appendChild(details)
            box.appendChild(detailsContainer);
    

            moviesContainer.appendChild(box)

        });
}
/*filter function */
function applyFilters() {

    moviesContainer.textContent = '';

    const searchValue = searchInput.value.trim().toLowerCase();
    const searchRating = ratingFilter.value;
    
    
    let filtredMovies = dataResponse.filter(movie => {

        //search
        const matchSearch = movie.name.toLowerCase().includes(searchValue);

        //filter rating
        let matchRating;
        if (searchRating === 'all') {

            matchRating = true
        } 
        else {
            matchRating = movie.rating.average >= Number(searchRating)
        }
    
        return matchSearch && matchRating

        
    })

    //message displayed if there are no movies found
     if (filtredMovies.length === 0) {

        const filterResult = document.createElement('h2');
        filterResult.textContent = 'No movies found 😕';

        moviesContainer.appendChild(filterResult)
     } else {
            filtredMovies = sortData(filtredMovies)
            displayMovies(filtredMovies)
     }

     console.log("search:", searchValue);
    console.log("movies:", dataResponse.length);
}

//search event
searchInput.addEventListener('input', () => {
    applyFilters()
})



/*sort function */
function sortData (data) {

    const sortValue = sortMovies.value;

    if (sortValue === 'default') {
        return data
    }

    return [...data].sort((a, b) => {

        if (sortValue === 'highToLow') {

            return b.rating.average - a.rating.average
        }

        return a.rating.average - b.rating.average

    })

}

sortMovies.addEventListener('change', () => {
    applyFilters()
})

//dark-light mode
themeBtn.addEventListener('click', () => {

    document.body.classList.toggle('dark')
});

//favorites movies
function toggleFavorite(movie) {

    const isFavorite = favorites.some(item => item.id === movie.id);

    if (isFavorite) {

        favorites = favorites.filter(item => item.id !== movie.id);

    } else {

        favorites.push(movie);
        
    }
    saveFavorites();
}

//show favorites movies
showFavorites.addEventListener('click', () => {

    moviesContainer.textContent = '';
    displayMovies(favorites);

});

//localstorage
function saveFavorites() {

localStorage.setItem('favorites', JSON.stringify(favorites));
}

//localstorage refresh
function loadFavorites() {

     favorites = JSON.parse(localStorage.getItem('favorites')) || [];
    
}