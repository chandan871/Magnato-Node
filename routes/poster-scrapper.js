var Scraper = require('images-scraper');
const express = require('express');
const TorrentSearchApi = require('torrent-search-api');
const fetch = require('node-fetch');
const listOfMoviePoster = require('../app-content/movie.collector');
const app = express();
app.use(express.json()); 
console.log('executing');
TorrentSearchApi.enableProvider('ThePirateBay');
storedPoster = [];
torrent = [];
listOfMovies = [];
const google = new Scraper({
  puppeteer: {
    headless: true,
    "executablePath": 'C:/Program Files/Google/Chrome/Application/chrome.exe'
  },
});


app.get('/movie-posters', (req, res) => {
    (async () => {
        const results = await google.scrape('Avenger End game', 2);
        console.log('results', results);
      })();
})

buildHomePoster = () => {
  const homePoster = ['The New Mutants', 'Tenet', 'Enola Holmes', 'Honest Thief', 'Wonder woman 1984', 'Avenger End Game',];
  homePoster.forEach((item) => {
    (async () => {
      const results = await google.scrape(item, 1);
      //console.log('results', results);
      storedPoster.push(results[0]);
    })();
  })
  console.log('stored', storedPoster);
}

buildHomePoster();
app.get('/posters', (req, res) => {
  res.status(200).json({'success' : true, 'moviesPosterResponse': storedPoster});
})

app.get('/list-of-posters', async (req, res) => {
  console.log(listOfMoviePoster.moviesPoster);
  res.status(200).json({'success' : true, 'moviesPosterResponse': listOfMoviePoster.moviesPoster});
})
module.exports = app;