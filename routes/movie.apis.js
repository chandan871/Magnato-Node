const express = require('express');
const TorrentSearchApi = require('torrent-search-api');
const homeMovies = require('../app-content/movie.collector');
const app = express();
app.use(express.json()); 
TorrentSearchApi.enableProvider('ThePirateBay');

const listOfMovies = [];

buildMoview = () => {
    homeMovies.moviews.forEach((movie) => {
        (async () => {
        const movieTorrent = await TorrentSearchApi.search(movie, '', 2);
        listOfMovies.push(movieTorrent);
      })();
      })
  }
buildMoview();

app.get('/list-of-movie', (req, res) => {
    console.log('torrentddddddd', homeMovies);
    console.log('torrentddddddd', listOfMovies);
    res.status(200).json({'success' : true, 'moviesPosterResponse': listOfMovies});
  })

  module.exports = app;