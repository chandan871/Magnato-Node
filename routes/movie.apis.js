const express = require('express');
var PosterScraper = require('images-scraper');
const MovieInfo = require('imdb-scrapper');
const TorrentSearchApi = require('torrent-search-api');
const homeMovies = require('../app-content/movie.collector');
const listOfMoviePoster = require('../app-content/movie.collector');
const app = express();
app.use(express.json()); 
TorrentSearchApi.enableProvider('ThePirateBay');

const google = new PosterScraper({
  puppeteer: {
    headless: true,
    "executablePath": 'C:/Program Files/Google/Chrome/Application/chrome.exe'
  },
});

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
    listOfMovies.forEach((movieArray) => {
      listOfMoviePoster.moviesPoster.forEach(poster => {
        if (movieArray[0].title.includes(poster.name.slice(0, 6))) {
          movieArray[0].image = poster.poster;
          console.log('itm matched');
        }
      });
    })
    res.status(200).json({'success' : true, 'moviesPosterResponse': listOfMovies});
  })

  app.get('/search-movie', (req, res) => {
    MovieInfo.simpleSearch('tenet').then((movieDetail) => {
      res.status(200).json({'success' : true, 'searchResult': movieDetail});
    }).catch((error) => {
      console.log(error);
    })
    //MovieInfo.simpleSearch('new world').then(val=>console.log(val));
  })

  app.get('/trending-movies', (req, res) => {
    MovieInfo.getTrending(50).then((trendingMovies) => {
      res.status(200).json({'success' : true, 'searchResult': trendingMovies});
    }).catch((error) => {
      console.log(error);
    })
    //MovieInfo.simpleSearch('new world').then(val=>console.log(val));
  })

  app.get('/movie-details', (req, res) => {
    console.log('passed from ui',res);
    const searchQuery = req.query.imdbId;
    console.log('passed from ui',searchQuery);
    MovieInfo.getFull(searchQuery).then((trendingMovies) => {
      res.status(200).json({'success' : true, 'searchResult': trendingMovies});
    }).catch((error) => {
      console.log(error);
    })
    //MovieInfo.simpleSearch('new world').then(val=>console.log(val));
  })

// https://www.google.com/search?q=cat
  app.get('/search', (request, response) => {
    const searchQuery = request.query.searchquery;
    if(searchQuery != null){
      try {
        (async () => {
          //const posterResults = await google.scrape(searchQuery, 1);
          //const torrentResult = await TorrentSearchApi.search(movie, '', 2);
          let [someResult, anotherResult] = await Promise.all([google.scrape(searchQuery, 1), TorrentSearchApi.search(searchQuery, '', 2)]);
          console.log('results', [someResult, anotherResult]);
          response.status(200).json({'successs': true, searchResult: someResult, torrentRes: anotherResult});
        })(); 
      } catch (error) {
        console.log(error);
        response.status(400).json({'successs': false, 'error': error, result: 'No result found'});
      }
    }else{
      response.end();
    }
});

  module.exports = app;