// movie rating system
let movies = ["Mission Impossible", "Ozarks", "Jennifer's Diary"];
let ratings = [5, 4.5, 4];
// function that adds movies and ratings to the arrays
function addMovie(movie, rating) {
    movies.push(movie);
    ratings.push(rating);
}
// function that gets the average rating of all movies
function getAverageRating() {
    let total = 0;
    for (let rating of ratings) {
        total += rating;
    }
    return total / ratings.length;
}
// function that finds the highest rated movie using loop
function getTopMovie() {
    for (let i = 0; i < ratings.length; i++) {
        if (ratings[i] === Math.max(ratings)) {
            return movies[i];
        }
    }
}
// print a summary of all movies and their ratings
function printSummary() {
    for (let i = 0; i < movies.length; i++) {
        console.log(`${movies[i]}: ${ratings[i]}`);
    }
printSummary();
Averageratings = getAverageRating();
TopMovies = getTopMovie();

console.log(`Average Rating: ${Averageratings}`);
console.log(`Top Movie: ${TopMovies}`);
}
// sort the movies by rating (highest to lowest) and display the sorted list
function sortMoviesByRating() {
    let movieRatings = movies.map((movie, index) => {
        return { movie: movie, rating: ratings[index] };
    });
    movieRatings.sort((a, b) => b.rating - a.rating);
    for (let item of movieRatings) {
        console.log(`${item.movie}: ${item.rating}`);
    }
}
sortMoviesByRating();