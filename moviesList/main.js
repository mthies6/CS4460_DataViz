function filterMoviesByYear(movies, year) {
    // TODO: Filter the movies based on the selected year. Return an array of movies that were released after the selected year.
    let filteredMovies = movies.filter(
        m => m.releaseYear > year
    );
    return filteredMovies;
}

function mapMovies(movies) {
    // TODO: Map the movies to a new array of objects with only the title, genre, rating, and release year.
    let mappedMovies = movies.map(
        m => ({
            title: m.title,
            genre: m.genre,
            rating: m.rating,
            releaseYear: m.releaseYear,
        })
    );
    return mappedMovies;
}

function calculateAverageRatingByGenre(movies) {
    // TODO: Calculate the average rating for each genre. Return an array of objects with the genre and average rating for that genre.
    // Hint: Use the dictionary data structure

    // find all possible genres
    // for each genre, calculate total and divide by count

    let genres = {};
    for (let m of movies){
        if (!(m.genre in genres)){
            genres[m.genre] = {
                count: 0,
                sum: 0
            };
        }
        genres[m.genre].count++;
        genres[m.genre].sum += m.rating;
    }

    let genreAverages = [];
    for (let g in genres){
        genreAverages.push({
            genre: g,
            averageRating: (genres[g].sum/genres[g].count)
        });
    }

    return genreAverages;
}

function joinTopMovieTitles(movies) {
    // TODO: Join the titles of the top 5 movies based on rating with a comma and space.
    
    let sorted = movies.sort(
        (a, b) => b.rating - a.rating
    );
    sorted.length = 5;
    let sortedTitles = [];
    for (let s of sorted){
        sortedTitles.push(s.title);
    }
    let joinedTopMovies = sortedTitles.join(", ");
    return joinedTopMovies;
}

function updateBars(yearSelection) {
    // TODO: Update the visualization based on the selected year. Call the functions you created and the updateVisualization() function in d3Setup.js.

    const mappedMovies = mapMovies(moviesList);
    let filteredMovies;
    if (yearSelection === "all") {
        // TODO: Add logic to handle the case where 'all' is selected
        filteredMovies = mappedMovies;
    } else {
        const year = parseInt(yearSelection);
        // TODO: Handle the case where an actual year is selected
        filteredMovies = filterMoviesByYear(mappedMovies, year);
    }

    const genreAverages = calculateAverageRatingByGenre(filteredMovies);
    
    // TODO: Use the updateVisualizaiton function to actually update the bar chart
    updateVisualization(genreAverages);
    let topMovieTitles = joinTopMovieTitles(filteredMovies);
    // TODO: Get topMovieTitles using the joinTopMovieTitles function
    setTopMovies(topMovieTitles);
}