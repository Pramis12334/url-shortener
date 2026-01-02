
const urlSchema = require('../Models/url');
const shortid = require('shortid');

const shortCode = async (req, res) =>{
   const longcode = req.body.longcode;
   const shortcode = shortid.generate();

   const shortUrl = `http://localhost:3000/${shortcode}`;

   const newUrl = new urlSchema({ shortcode, longcode});

   await newUrl.save();

   res.render("index",{shortUrl});
   console.log(newUrl);
   
};

const getOriginalUrl = async(req, res)=>{
const shortcode = req.params.shortcode;


const originalurl = await urlSchema.findOne({shortcode});
if(originalurl){
    res.redirect(originalurl.longcode);

} else {
    res.send("Invalid shorturl");
}
};



module.exports = { shortCode, getOriginalUrl};