const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const config = require('config');
const reigster = require('./routes/registration');
const login = require('./routes/loginauth');
const testapi = require('./routes/testapi');
//const download = require('./routes/download');
const posterScrapper = require('./routes/poster-scrapper');
const movieApis = require('./routes/movie.apis');
const tvApis = require('./routes/tv-apis');
const app = express();


/* if(!config.get('jwtPrivateKey')){
        console.log("FATEL ERROR: jwtPrivateKey is not defined");
        process.exit(1);
}
 */
/* 
mongoose.connect('mongodb://localhost/Kantaas')
        .then(()=>{console.log('connected to monogdb');})
        .catch((err)=>{console.log('something went wrong', err);}); */
app.use(express.json());
app.use(cors());
app.use(reigster);
app.use(login);
app.use(testapi);
//app.use(download);
app.use(posterScrapper);
app.use(movieApis);
app.use(tvApis);
const port = process.env.Port || 9000;
//app.listen(port);
app.listen(port, '0.0.0.0', function() {
        console.log('Listening to port:  ' + port);
    });
console.log(`listening to the port ${port}`);