// VOTRE CODE PROBABLE (avec l'erreur) :
const fs = require('fs');

// Pour creer un fichier et y ecrire du texte
/*fs.writeFile('./fichier.txt'), 'Je developpe em Node', ()=> {
    console.log('Creation de fichier avec succe');
}*/


// pour lire un fichier 
fs.readFile('./fichier.txt', 'utf-8', (erreur, donee) => {
    if (erreur) {
        console.log('Erreur de lecture de fichier', erreur);
    } else {
        console.log('Contenu du fichier :', donee);
    }
});


// supprimier un fichier

