const express = require('express');
const fs = require('fs')
const path = require('path')
var PosterScraper = require('images-scraper');
const MovieInfo = require('imdb-scrapper');
const TorrentSearchApi = require('torrent-search-api');
const WebTorrent = require('webtorrent');
const _ = require('lodash'); 
const homeMovies = require('../app-content/movie.collector');
const listOfMoviePoster = require('../app-content/movie.collector');
const app = express();
app.use(express.json()); 
TorrentSearchApi.enableProvider('ThePirateBay');
var client = new WebTorrent()

const google = new PosterScraper({
  puppeteer: {
    headless: true,
    "executablePath": 'C:/Program Files/Google/Chrome/Application/chrome.exe'
  },
});

const listOfMovies = [];
let file = {};
let magnetURI;
mediaplayBackCount = 0;
let currentPlayingMediaName ='';
let clientSearchQuery = '';

buildMoview = () => {
    homeMovies.moviews.forEach((movie) => {
        (async () => {
        const movieTorrent = await TorrentSearchApi.search(movie, '', 2);
        listOfMovies.push(movieTorrent);
      })();
      })
  }
buildMoview();

const addTorrent = (magnetURI) => {
  //console.log('torrent added',magnetURI);
  client.add(magnetURI, function (torrent) {
    torrent.files.forEach(function(data) {
		console.log('torrent is getting ready from movie api');
      if (data.name.endsWith('.mkv') || data.name.endsWith('.mp4')) {
		 // console.log('formt match and playing', data.name);
        file = data;
      }
    
  });
});
}

app.get('/list-of-movie', (req, res) => {
    listOfMovies.forEach((movieArray) => {
      listOfMoviePoster.moviesPoster.forEach(poster => {
        if (movieArray[0].title.includes(poster.name.slice(0, 6))) {
          movieArray[0].image = poster.poster;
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
    const searchQuery = req.query.imdbId;
    MovieInfo.getFull(searchQuery).then((trendingMovies) => {
      res.status(200).json({'success' : true, 'searchResult': trendingMovies});
    }).catch((error) => {
      console.log(error);
    })
    //MovieInfo.simpleSearch('new world').then(val=>console.log(val));
  })

// http://localhost:9000/search?searchquery=id
  app.get('/search', (request, response) => {
    const searchQuery = request.query.searchquery;
    if(searchQuery != null){
      try {
        (async () => {
          //const posterResults = await google.scrape(searchQuery, 1);
          const torrentResult = await TorrentSearchApi.search(searchQuery, '', 10);
          // let [someResult, anotherResult] = await Promise.all([google.scrape(searchQuery, 1), TorrentSearchApi.search(searchQuery, '', 2)]);
          // console.log('results', [someResult, anotherResult]);
          // response.status(200).json({'successs': true, searchResult: someResult, torrentRes: anotherResult});
          const torrentHtmlDetail = await TorrentSearchApi.getTorrentDetails(torrentResult[0]);
          //console.log(torrentHtmlDetail);
          response.status(200).json({'successs': true, torrentRes: torrentResult});
          //checkTorrentClientStatus();
          const torrentClient = filterTorrentBySize(torrentResult)[0];
          addTorrent(torrentClient.magnet);
          //let magnetURI = torrentResult[0].magnet;
          mediaplayBackCount++;
          currentPlayingMediaName = torrentClient.title;
        })(); 
      } catch (error) {
        console.log(error);
        response.status(400).json({'successs': false, 'error': error, result: 'No result found'});
      }
    }else{
      response.end();
    }
});

app.get('/set-torrent', (request, response) => {
  //const updated = request.query.searchquery;
  //console.log('currentmedia', currentPlayingMediaName, 'mediaplayBackCount', mediaplayBackCount);
  //console.log('check condition', !_.isEmpty(file) && !currentPlayingMediaName.includes(file.name.replace(/\./g,' ').slice(0, 6)))
  console.log('fileeeeeee', file);
  if (!_.isEmpty(file) && mediaplayBackCount <=1) {
    response.status(200).json({'successs': true});
  } if (!_.isEmpty(file) && currentPlayingMediaName.replace(/\./g,' ').includes(file.name.replace(/\./g,' ').slice(0, 6))) {
    response.status(200).json({'successs': true});
  } else {
  response.status(200).json({'successs': false});
}
});

app.get('/clear-user-activity', (req, res) => {
  try {
    client.destroy((error) => {
      res.status(200).json({'successs': true, status: error});
    })
  } catch (error) {
    res.status(200).json({'successs': true, status: error});
  }
})

//stream torrent file

app.get('/media-source', function(req, res) {
  //console.log('playing',file.name); 
  //console.log('whole  playing',file);
  let range = req.headers.range;
	if(!range)
	{
		let err = new Error("Wrong range");
			err.status = 416;
	}
	let positions = range.replace(/bytes=/, "").split("-");
	let start = parseInt(positions[0], 10);
	let file_size = file.length;
	let end = positions[1] ? parseInt(positions[1], 10) : file_size - 1;
	let chunksize = (end - start) + 1;
	let head = {
		"Content-Range": "bytes " + start + "-" + end + "/" + file_size,
		"Accept-Ranges": "bytes",
		"Content-Length": chunksize,
		"Content-Type": "video/webm"
	}
	res.writeHead(206, head);
	let stream_position = {
		start: start,
		end: end
	}
	let stream = file.createReadStream(stream_position)
	stream.pipe(res);
	// const range = req.headers.range
	// console.log(range);
	
	// if (range) {
	// 	let positions = range.replace(/bytes=/, "").split("-");
	// let start = parseInt(positions[0], 10);
	// let file_size = file.length;
	// let end = positions[1] ? parseInt(positions[1], 10) : file_size - 1;
	// let chunksize = (end - start) + 1;
	// 	const media = file.createReadStream({start, end})
	// 	const head = {
	// 		'Content-Range': `bytes ${start}-${end}/${file_size}`,
	// 		'Accept-Ranges': 'bytes',
	// 		'Content-Length': chunksize,
	// 		'Content-Type': 'video/webm',
	// 	}
	// 	res.writeHead(206, head)
	// 	media.pipe(res)
	// } else {
	// 	const head = {
	// 		'Content-Length': file_size,
	// 		'Content-Type': 'video/webm',
	// 	}
	// 	res.writeHead(200, head)
	// 	fs.createReadStream(file).pipe(res)
  //   }
});

const checkTorrentClientStatus = () => {
  console.log('client', file.magnetURI);
  if (!_.isEmpty(file)) {
    //console.log(file);
    client.remove(file.magnetURI, (err) => {
      console.log(err);
    })
    //client.destroy(function (error){console.log('error occured', error)});
  }
}

const filterTorrentBySize = (torrentArray) => {
  let filteredTorrent = _.filter(
    torrentArray, function(item) {
       return (filterBySize(item.size) < 22 || filterBySize.length > 3) && (item.title.indexOf("CAM") == -1);
    });
  //console.log(filteredTorrent);
  return filteredTorrent;
}
const filterBySize = (size) => {
  let numb = size.match(/\d/g);
  return numb.join("");
}
  module.exports = app;

  //.mkv file are supported which are less than 1gb
  //create a filter function to get torrent which are playable
  //mkv files < 1gb, mp4, br/bd rip, works
  //create a button in UI as play in HD, and filter mp4 torrents using 