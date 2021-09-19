const express = require('express');
const fs = require('fs')
const path = require('path')
const TorrentSearchApi = require('torrent-search-api');
const _ = require('lodash'); 
const app = express();
app.use(express.json()); 
const movieArt = require('movie-art');
const imdbScrap = require('imdb-scrapper');
TorrentSearchApi.enableProvider('Eztv');

  function getTorrent() {
    (async () => {
      const torrentResult = await TorrentSearchApi.search('tt1520211', '', 10);
      console.log('result error', torrentResult)
    })(); 
}


  //getTorrent();

  const getMediaPoster = () => {
    movieArt('Too Close (TV Mini-Series 2021)', (error, response) => {
      console.log('poster',response)
      //=> http://path/to/oceans_eleven.jpg
  })
  }

  getMediaPoster();


  app.get('/home-tv', async (req, res) => {
    getTrendingTvShow().then((tv) => {
      res.status(200).json({'success' : true, 'trendingTvSeries': tv});
  });
  })

  const getTrendingTvShow = () => {
   return imdbScrap.getTrending(28, 'tv').then((list) => {
      return list;
    }).catch((error) => {
      return error;
      console.log(error);
    })
  }

  //getTrendingTvShow();


    module.exports = app;