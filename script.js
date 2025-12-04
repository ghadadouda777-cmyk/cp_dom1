const bouton = document.getElementById('monBouton');
const maDiv = document.getElementById('maDiv');

function couleurAleatoire() {
    return '#' + Math.floor(Math.random() * 16777215)
        .toString(16)
        .padStart(6, '0');
}

function changerCouleur() {
    maDiv.style.backgroundColor = couleurAleatoire();
}

bouton.addEventListener('click', changerCouleur);
