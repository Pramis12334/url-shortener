const express = require('express');
const path = require('path');
const app = express();
const db = require('./Models/url');
const {shortCode, getOriginalUrl} = require('./Controllers/shortcode');

app.use(express.json());
app.use(express.urlencoded({extended: true}));
app.use(express.static(path.join(__dirname,'public')));
app.set('view engine','ejs');

app.get('/', (req, res)=>{
res.render("index",{shortUrl});
});
app.post('/shortener',shortCode);

app.get('/:shortcode',getOriginalUrl);

app.listen(3000,()=>{
    console.log("Server is running on port 3000");
});