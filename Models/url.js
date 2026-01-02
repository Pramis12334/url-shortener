const mongoose = require('mongoose');

mongoose
.connect("mongodb://127.0.0.1:27017/url-shortener")
.then(console.log("Mongodb is connected"))
.catch((err)=>{console.log(err);
});

const urlSchema = new mongoose.Schema({
    shortcode: String,
    longcode: String
});

module.exports=mongoose.model("url",urlSchema);

