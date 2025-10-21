import express from 'express';
import fetch from 'node-fetch';
const solarSystem = (await import('npm-solarsystem')).default;

const app = express();
app.set("view engine", "ejs");
app.use(express.static("public"));

app.get('/', async (req, res) => {
   let url = "https://pixabay.com/api/?key=5589438-47a0bca778bf23fc2e8c5bf3e&per_page=50&orientation=horizontal&q=solar%20system";
   let response = await fetch(url);
   let data = await response.json();
   console.log(data);
   let randomImage = data.hits[Math.floor(Math.random() * 49) + 1].webformatURL;
   res.render('home.ejs', {randomImage})
});


app.get('/planet', (req, res) => {
   let planet_name = req.query.planetName;
   let planetInfo = solarSystem[`get${planet_name}`]();
   res.render('planetInfo.ejs', {planetInfo, planet_name});
});

app.get('/object', (req, res) => {
   let object_name = req.query.objectName;
   let objectInfo = solarSystem[`get${object_name}`]();
   res.render('solarObjectInfo.ejs', {objectInfo, object_name});
});

app.get('/nasa_pod', async (req, res) => {
    let podUrl = `https://api.nasa.gov/planetary/apod?api_key=9mUzIkhlZCZaOoMfspg7jMmwZCZ4LiRHtkgkambD&date=2025-10-14`;
    let podResponse = await fetch(podUrl);
    let podData = await podResponse.json();
    console.log(podData);
    res.render('nasaPod.ejs', {podData});
});

app.listen(3000, () => {
   console.log('server started');
});
