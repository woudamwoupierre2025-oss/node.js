/*const http = require('http');

const server = http.createServer((req, res) => {
    console.log("Requête reçue : ");
})
server.listen(3000, "localhost",() => {
    console.log("Serveur démarré sur le port 3000");
})*/

const http = require('http');
const fs = require('fs');
// definition de lentete

const server = http.createServer((req, res) => {
    // Définition de l'en-tête (à l'intérieur de la callback)
    res.setHeader("Content-Type", "text/html; charset=utf-8");
    
    // Définition de la réponse selon l'URL
    let fichier = "";
    if (req.url === "/" || req.url === "/acceuil")  // Note : c'est "acceuil" avec 2 c
        fichier ="./IHM/acceuil.html";
    else if (req.url === "/profil")  // Note : c'est "profil" avec 1 l
        fichier = "./IHM/profil.html";
    else{  
        fichier = "./IHM/erreur.html";
    }
    
    // Lecture du fichier et envoi de son contenu dans la réponse
    fs.readFile(fichier, 'utf-8', (erreur, donnee) => {
        if (erreur) {
            console.log('Erreur de lecture de fichier', erreur);
            res.write("Erreur de lecture du fichier");
        } else {
            res.write(donnee);
        }
        res.end(); // Finalisation de la réponse
    });
});

const PORT = process.env.PORT || 3001;
server.listen(PORT, "localhost",() => {
    console.log(`Serveur démarré sur le port ${PORT}`);
});