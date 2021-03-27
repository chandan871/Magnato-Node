const express = require('express');
const WebTorrent = require('webtorrent');
const fs = require('fs')
const path = require('path');
const app = express();
app.use(express.json());
var client = new WebTorrent()

//var magnetURI = 'magnet:?xt=urn:btih:08ada5a7a6183aae1e09d831df6748d566095a10&dn=Sintel&tr=udp%3A%2F%2Fexplodie.org%3A6969&tr=udp%3A%2F%2Ftracker.coppersurfer.tk%3A6969&tr=udp%3A%2F%2Ftracker.empire-js.us%3A1337&tr=udp%3A%2F%2Ftracker.leechers-paradise.org%3A6969&tr=udp%3A%2F%2Ftracker.opentrackr.org%3A1337&tr=wss%3A%2F%2Ftracker.btorrent.xyz&tr=wss%3A%2F%2Ftracker.fastcast.nz&tr=wss%3A%2F%2Ftracker.openwebtorrent.com&ws=https%3A%2F%2Fwebtorrent.io%2Ftorrents%2F&xs=https%3A%2F%2Fwebtorrent.io%2Ftorrents%2Fsintel.torrent';
//var magnetURI = 'magnet:?xt=urn:btih:f93ff5b73779cdef6dcbc519dbff520c25408992&dn=The.Neighborhood.S02E12.HDTV.x264-SVA%5Beztv%5D.mkv%5Beztv%5D&tr=udp%3A%2F%2Ftracker.coppersurfer.tk%3A80&tr=udp%3A%2F%2Fglotorrents.pw%3A6969%2Fannounce&tr=udp%3A%2F%2Ftracker.opentrackr.org%3A1337%2Fannounce&tr=udp%3A%2F%2Fexodus.desync.com%3A6969';
var magnetURI = 'magnet:?xt=urn:btih:182B1965ADF9DCD3CDAE27C68DE9E810CEF75346&dn=undefined&tr=udp%3A%2F%2Ftracker.coppersurfer.tk%3A6969%2Fannounce&tr=udp%3A%2F%2F9.rarbg.to%3A2920%2Fannounce&tr=udp%3A%2F%2Ftracker.opentrackr.org%3A1337&tr=udp%3A%2F%2Ftracker.internetwarriors.net%3A1337%2Fannounce&tr=udp%3A%2F%2Ftracker.leechers-paradise.org%3A6969%2Fannounce&tr=udp%3A%2F%2Ftracker.pirateparty.gr%3A6969%2Fannounce&tr=udp%3A%2F%2Ftracker.cyberia.is%3A6969%2Fannounce';  
var file = {};
  client.add(magnetURI, function (torrent) {
    torrent.files.forEach(function(data) {
		console.log('torrent is getting ready');
      if (data.name.endsWith('.mkv') || data.name.endsWith('.mp4')) {
		  console.log('formt match as mkv/mp4');
        file = data;
      }
    
  });
});

app.get('/', (req, res)=>{
    res.sendFile(path.join(__dirname + '/index.html'))
})


app.post('/addtorrent', function(req, res) {
  //console.log(req);
//var magnetURI = 'magnet:?xt=urn:btih:08ada5a7a6183aae1e09d831df6748d566095a10&dn=Sintel&tr=udp%3A%2F%2Fexplodie.org%3A6969&tr=udp%3A%2F%2Ftracker.coppersurfer.tk%3A6969&tr=udp%3A%2F%2Ftracker.empire-js.us%3A1337&tr=udp%3A%2F%2Ftracker.leechers-paradise.org%3A6969&tr=udp%3A%2F%2Ftracker.opentrackr.org%3A1337&tr=wss%3A%2F%2Ftracker.btorrent.xyz&tr=wss%3A%2F%2Ftracker.fastcast.nz&tr=wss%3A%2F%2Ftracker.openwebtorrent.com&ws=https%3A%2F%2Fwebtorrent.io%2Ftorrents%2F&xs=https%3A%2F%2Fwebtorrent.io%2Ftorrents%2Fsintel.torrent'
let filesInfo = [];
var tracker = '&tr=wss%3A%2F%2Ftracker.btorrent.xyz&tr=wss%3A%2F%2Ftracker.openwebtorrent.com&tr=wss%3A%2F%2Ftracker.fastcast.nz&ws=https%3A%2F%2Fwebtorrent.io%2Ftorrents%2F';

let magnetURI = req.body.magnet+tracker;
console.log(magnetURI);


client.add(magnetURI, { path: 'StreamApp/assets/' }, function (torrent) {
  console.log(torrent.name);
  /* var file = torrent.files.find(function (file) {
    return file.name.endsWith('.mp4')
  }) */

  /* torrent.files.forEach((file)=>{
      file.on('done', function () {
        console.log('torrent download finished'); 
      })
      filesInfo.push(file);
  }) */

  torrent.on('done', function () {
    console.log('torrent download finished');
  })

  
    filesInfo.push({'torrentName':torrent.name});
  
  res.send({"FileInfo": filesInfo});
  
})



   /*  client.add(torrentId, torrent => {
  const files = torrent.files
  let length = files.length
  // Stream each file to the disk
  files.forEach(file => {
    const source = file.createReadStream()
    const destination = fs.createWriteStream(file.name)
    source.on('end', () => {
      console.log('file:\t\t', file.name)
      // close after all files are saved
      length -= 1
      if (!length) process.exit()
    }).pipe(destination)
  })
}) */

/* client.add(torrentId, { path: '../assets' }, function (torrent) {
    torrent.on('done', function () {
      console.log('torrent download finished')
    })
  })

})
 */
})

app.get('/downloadblob', (req, res)=>{
	const file = path.resolve(__dirname, '../assets/sample.mp4');
	console.log("called");
	
	res.download(file);
})

//stream torrent file

app.get('/videos', function(req, res) {
  //console.log('file',file);
  let range = req.headers.range;
	//
	//	6.	Make sure the browser ask for a range to be sent.
	//
	if(!range)
	{
		//   
		// 	1.	Create the error
		//
		let err = new Error("Wrong range");
			err.status = 416;

		//
		//	->	Send the error and stop the request.
		//
		//return next(err);
	}

	//
	//	7.	Convert the string range in to an array for easy use.
	//
	let positions = range.replace(/bytes=/, "").split("-");

	//
	//	8.	Convert the start value in to an integer
	//
	let start = parseInt(positions[0], 10);

	//
	//	9.	Save the total file size in to a clear variable
	//
	let file_size = file.length;

	//
	//	10.	IF 		the end parameter is present we convert it in to an
	//				integer, the same way we did the start position
	//
	//		ELSE 	We use the file_size variable as the last part to be
	//				sent.
	//
	let end = positions[1] ? parseInt(positions[1], 10) : file_size - 1;

	//
	//	11.	Calculate the amount of bits will be sent back to the
	//		browser.
	//
	let chunksize = (end - start) + 1;

	//
	//	12.	Create the header for the video tag so it knows what is
	//		receiving.
	//
	let head = {
		"Content-Range": "bytes " + start + "-" + end + "/" + file_size,
		"Accept-Ranges": "bytes",
		"Content-Length": chunksize,
		"Content-Type": "video/webm"
	}

	//
	//	13.	Send the custom header
	//
	res.writeHead(206, head);

	//
	//	14.	Create the createReadStream option object so createReadStream
	//		knows how much data it should be read from the file.
	//
	let stream_position = {
		start: start,
		end: end
	}

	//
	//	15.	Create a stream chunk based on what the browser asked us for
	//
	let stream = file.createReadStream(stream_position)

	//
	//	16.	Pipe the video chunk to the request back to the request
	//
	stream.pipe(res);

	//
	//	->	If there was an error while opening a stream we stop the
	//		request and display it.
	//
	/* stream.on("error", function(err) {

		return next(err);

	}); */



});

module.exports = app;

