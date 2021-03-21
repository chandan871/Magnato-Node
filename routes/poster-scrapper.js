var Scraper = require('images-scraper');
const PirateBay = require('thepiratebay');
const express = require('express');
const TorrentSearchApi = require('torrent-search-api');
const fetch = require('node-fetch');
const app = express();
app.use(express.json()); 
console.log('executing');
TorrentSearchApi.enableProvider('ThePirateBay');
// storedPoster = [];
// torrent = [];
// const google = new Scraper({
//   puppeteer: {
//     headless: false,
//     "executablePath": 'C:/Program Files/Google/Chrome/Application/chrome.exe'
//   },
// });
// (async () => {
//   const searchResults = await PirateBay.search('harry potter', {
//     category: 'video',
//     page: 3
//   })
//   console.log('gddfgdfgd', searchResults)
// })();


// //buildHomePoster();
// app.get('/movie-posters', (req, res) => {
//     (async () => {
//         const results = await google.scrape('Avenger End game', 2);
//         console.log('results', results);
//       })();
// })

// buildHomePoster = () => {
//   const homePoster = ['The New Mutants', 'Tenet', 'Enola Holmes', 'Honest Thief', 'Wonder woman 1984', 'Avenger End Game',];
//   homePoster.forEach((item) => {
//     (async () => {
//       const results = await google.scrape(item, 1);
//       //console.log('results', results);
//       storedPoster.push(results[0]);
//     })();
//   })
//   console.log('stored', storedPoster);
// }
// buildHomePoster();
// app.get('/posters', (req, res) => {
//   res.status(200).json({'success' : true, 'moviesPosterResponse': storedPoster});
// })

// getTorrentLink = async () => {
//    torrentDtails = await PirateBay.search('Tenet', {
//       category: 'all',    // default - 'all' | 'all', 'audio', 'video', 'xxx',
//                           //                   'applications', 'games', 'other'
//                           //
//                           // You can also use the category number:
//                           // `/search/0/99/{category_number}`
//       filter: {
//         verified: false    // default - false | Filter all VIP or trusted torrents
//       },
//       page: 0,            // default - 0 - 99
//       orderBy: 'leeches', // default - name, date, size, seeds, leeches
//       sortBy: 'desc'      // default - desc, asc
//     })
//     torrent.push(torrentDtails);
//     console.log('getTorrent', torrent);
//     //return torrentDtails;
// }
//getTorrentLink();
app.get('/torrentinfo', async (req, res) => {
  // const torrents = await TorrentSearchApi.search('Tenet', 'Movies', 3);
  // console.log('torrentddddddd', torrents);

  fetch('https://eztv.re/api/get-torrents?limit=10&page=1')
    .then(res => res.json())
    .then(json => console.log(json));
  //res.status(200).json({'success' : true, 'moviesPosterResponse': torrent});
})
module.exports = app;