const express = require('express');
const WebTorrent = require('webtorrent');
const fs = require('fs')
const path = require('path')
var torrentStream = require('torrent-stream');
const app = express();

var client = new WebTorrent()
app.use(express.json()); 

app.get('/stream', (req, res)=>{
    res.sendFile(path.join(__dirname + '/index.html'))
})


app.get('/video', function(req, res) {
	const path = 'assets/sample.mp4'
	const stat = fs.statSync(path)
	const fileSize = stat.size
	const range = req.headers.range
	console.log(range);
	
	if (range) {
		const parts = range.replace(/bytes=/, "").split("-")
		const start = parseInt(parts[0], 10)
		const end = parts[1] ? parseInt(parts[1], 10) : fileSize-1
		const chunksize = (end-start)+1
		const file = fs.createReadStream(path, {start, end})
		const head = {
			'Content-Range': `bytes ${start}-${end}/${fileSize}`,
			'Accept-Ranges': 'bytes',
			'Content-Length': chunksize,
			'Content-Type': 'video/mp4',
		}
		res.writeHead(206, head)
		file.pipe(res)
	} else {
		const head = {
			'Content-Length': fileSize,
			'Content-Type': 'video/mp4',
		}
		res.writeHead(200, head)
		fs.createReadStream(path).pipe(res)
    }
    
    //var magnet = 'magnet:?xt=urn:btih:dcfd61dcc65544358d6deaf4b3fb951eed8e6f0f&dn=They+Live+-+Preacher+Speech+720p&tr=udp%3A%2F%2Ftracker.leechers-paradise.org%3A6969&tr=udp%3A%2F%2Fzer0day.ch%3A1337&tr=udp%3A%2F%2Fopen.demonii.com%3A1337&tr=udp%3A%2F%2Ftracker.coppersurfer.tk%3A6969&tr=udp%3A%2F%2Fexodus.desync.com%3A6969';

})

/* app.get('/downloadblob', (req, res)=>{
	const file = path.resolve(__dirname, '../assets/sample.mp4');
	console.log("called");
	
	res.download(file);
}) */

module.exports = app;

