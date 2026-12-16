

let search = document.getElementById('searchInput');
let searchButton = document.getElementById('searchButton');
let api = 'https://www.omdbapi.com/?i=tt3896198&apikey=30f1c496';
let movieDetails = document.getElementById('movieDetails');
let poster = document.getElementById('posterImg');
let worth = document.getElementById('worth');
let movieDetailsData = document.getElementById('movieDetailsData');

function fetchMoviesStar(imdbRating){
     let ratingPercentage = (imdbRating / 10) * 100;
            let starsRating = '';
            for (let i = 0; i < 5; i++) {
                if (ratingPercentage >= (i + 1) * 20) {
                    starsRating += '<span class="text-yellow-500">&#9733;</span>';
                } else if (ratingPercentage >= i * 20) {
                    starsRating += '<span class="text-yellow-500">&#9733;</span>';
                } else {
                    starsRating += '<span class="text-gray-400">&#9733;</span>';
                }
            }        
          return starsRating;
}

function worthWatching(imdbRating,worth){
    let watching='';
       if(imdbRating >= 8){
            watching = 'Worth watching'; 
            worth.style.backgroundColor='Green';
        }else if(imdbRating >= 6 && imdbRating < 8){
            watching = 'Twice watchable';
            worth.style.backgroundColor='orange';
        }else if(imdbRating < 6){
            watching = 'Time Waste'; 
            worth.style.backgroundColor='Red';
        }
        return watching;
}

searchButton.addEventListener('click', () => {
    let movieTitle = search.value;
    api = `https://www.omdbapi.com/?t=${movieTitle}&apikey=30f1c496`;

    fetch(api).then(data => data.json()).then(data => {   
         if (data.Response === 'False') {
            movieDetails.classList.add('movieError');
            movieDetails.innerHTML = '<p>Movie not found.</p>';
        } else {
            
        let movieTitle = data.Title;
        let moviePoster = data.Poster;
        let Writer = data.Writer;
        let Director = data.Director;
        let Actors = data.Actors;     
        let Released = data.Released;
        let Country = data.Country;      
        let imdbRating = data.imdbRating;
        let imdbVotes = fetchMoviesStar(imdbRating);
        let watching = worthWatching(imdbRating,worth);
        
    movieDetails.style=`display: flex;
    justify-content: space-evenly;
    flex-direction: row;
    flex-wrap: wrap;`;
        poster.innerHTML =`<img src="${moviePoster}" class="mx-auto w-half h-auto rounded-2xl" alt="${movieTitle}">
             <h2 class="text-xl font-bold ">${movieTitle} ${imdbVotes}</h2>`;
        worth.innerText=`${watching}`;
        movieDetailsData.innerHTML = `           
            <h1><strong>Writer:</strong> ${Writer}</h1>
            <h3><strong>Director:</strong> ${Director}</h3>
            <h3><strong>Actors:</strong> ${Actors}</h3>
            <h3><strong>Released:</strong> ${Released}</h3>
            <h3><strong>Country:</strong> ${Country}</h3>`;                      
        }   
       
    }).catch(err => {
        movieDetails.classList.add('movieError');
        movieDetails.innerHTML = `<p>${err}</p>`;
        console.log(err);
    });
});