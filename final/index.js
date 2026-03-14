const cors = require('cors');
const express = require('express');
const path = require('path');
const { nanoid } = require('nanoid');
const { writeFileSync } = require('fs');

const db = require("./db.json");

const app = express();
app.use(express.json())
app.use(cors())
app.use(express.static(path.join(__dirname, 'dist')));

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'dist', 'index.html'));
});

let urlDatabase = db || {};

app.post("/shorten", (req, res) => {

    const { longUrl } = req.body || {};

    if(!longUrl) return res.status(400).send("Lütfen bir URL göndererek deneyin.")
    
    const id = nanoid(6)
    urlDatabase[id] = longUrl;

    writeFileSync("./db.json", JSON.stringify(urlDatabase))
  
    res.json("URL Kısaltıldı! Kısaltılmış URL: http://localhost:3000/"+id)
})

app.get("/total", (req, res) => {
    res.json({ 
        message:"Toplam Kısaltılmış URL Sayısı: " + Object.keys(urlDatabase).length, 
        total: Object.keys(urlDatabase).length 
    })
})

app.get("/:id", (req, res) => {
    const { id } = req.params;

    if(!urlDatabase[id]) return res.status(404).send("Böyle bir URL bulunamadı.")
    
    if(urlDatabase[id].startsWith("http://") || urlDatabase[id].startsWith("https://")) res.redirect(urlDatabase[id])
    else res.redirect("https://" + urlDatabase[id])

})

app.listen(3000, () => {
    console.log("3000 Portunda Çalışmaya Başladım.")
})