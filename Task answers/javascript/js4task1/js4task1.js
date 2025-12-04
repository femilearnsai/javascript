// Movie Collection Tracker
let movie ={
    title : "Jennifer's Diaries",
    director: "Funke Akindele",
    releaseYear: 2020,
    rating: 4.5
}

function getSummary(){
    return `${movie.title}, directed by ${movie.director}, released in ${movie.releaseYear}, has a rating of ${movie.rating}/5.`;
}
console.log(getSummary());

// add a new property to the movie object
let isWatched = true;
console.log(movie);

// create an array of at least 3 movies and write a function to display only the movings rating >=8.
let movies = [
    {
        title: "The Blacklist",
        director: "Joe Carnahan",
        releaseYear: 2010,
        rating: 8.8
    },
    {
        title: "Prison Break",
        director: "Paul Scheuring", 
        releaseYear: 2008,
        rating: 9.0
    },
    {
        title: "Ozark",
        director: "Bill Dubuque", 
        releaseYear: 2017,
        rating: 8.4
    },
    {
        title: "Peaky Blinders",
        director: "Steven Knight", 
        releaseYear: 2013,
        rating: 8.8
    },
    {
        title: "Squid Game",
        director: "Hwang Dong-hyuk", 
        releaseYear: 2021,
        rating: 6.0
    }
];

function getTopMovies(movies){
    return movies.filter(movie => movie.rating >= 8);
}
getTopMovies(movies).forEach(movie => {
    console.log(`${movie.title} - Rating: ${movie.rating}`);
});