const express = require('express');
const app = express();
const port = 8080;

app.use(express.json());

let movies = [
    { id: 1, title: "Inception", director: "Christopher Nolan", year: 2010 },
    { id: 2, title: "The Matrix", director: "Lana Wachowski, Lilly Wachowski", year: 1999 },
    { id: 3, title: "Interstellar", director: "Christopher Nolan", year: 2014 }
];

app.get('/movies', (req, res) => {
    const { year } = req.query;

    if (year) {
        const filteredMovies = movies.filter(movie => movie.year === +year);
        return res.status(200).json(filteredMovies);
    }
    res.status(200).json(movies);
});

app.get('/movies/:id', (req, res) => {
    const movieId = req.params.id;
    const movie = movies.find(movie => String(movie.id) === movieId);
    if (!movie) {
        return res.status(404).send('Not Found');
    }
    res.status(200).send(movie);
});

app.post('/movies', (req, res) => {
    const { title, director, year } = req.body;

    if (!title || !director || year === undefined) {
        return res.status(400).json({message: 'გთცოვთ შეავსოთ ყველა ველი'});
    }

    if (typeof year !=="number") {
        return res.status(400).json({message: "year აუცილებლად უნდა იყოს რიცხვი"});
    }

    const newMovie = {
        id: crypto.randomUUID(),
        title,
        director,
        year
    };
    movies.push(newMovie);
    res.status(201).send(newMovie);
});


app.patch('/movies/:id', (req, res) => {
    const movieId = req.params.id;
    const movie = movies.find(movie => String(movie.id) === movieId);
    if (!movie) {
        return res.status(404).send('Not Found');
    }

    const { title, director, year } = req.body;

    if (title !== undefined) {
        movie.title = title;
    }

    if (director !== undefined) {
        movie.director = director;
    }

    if (year !== undefined) {
        if (typeof year !== "number") {
            return res.status(400).json({ message: 'year აუცილებლად უნდა იყოს რიცხვი' });
        }
        movie.year = year;
    }


    res.status(200).send(movie);
});

app.delete('/movies/:id', (req, res) => {
    const movieId = req.params.id;
    const movieIndex = movies.findIndex(movie => String(movie.id) === movieId);

    if (movieIndex === -1){
        return res.status(404).send('Not Found');
    }
    movies.splice(movieIndex, 1);

    res.status(200).json({message: 'Successfully deleted'});
});

app.use((req, res) => {
    res.status(404).send('გვერდი ვერ მოიძებნა');
});


app.listen(port, () => {
    console.log(`Listening on port ${port}`);
});