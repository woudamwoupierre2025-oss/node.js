const express = require('express');
const { log } = require('node:console');
const { nextTick } = require('node:process');
const app = express();
const morgan = require('morgan');


//Ressource statique
app.use(express.static("public"));

app.use(morgan("dev")); // Middleware de journalisation des requêtes


app.use((req, res, next) => {  
    console.log("Requête reçue : ", Date().toString());
    next(); // Appelle le middleware suivant
});

app.get('/profil', (req, res) => {
    res.status(200).sendFile("IHM/profil.html", {root : __dirname});
});

app.get("/", (req, res) => {
    res.status(200).sendFile("IHM/erreur.html", {root : __dirname});
});
app.use( (req, res) => {
    res.status(404).sendFile("IHM/erreur.html", {root : __dirname});
});



// creer le server

app.listen(3001, () => {
    console.log("Serveur démarré sur le port 3001");
});
