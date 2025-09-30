// Sélection des éléments
const fenetre = document.getElementById('fenetre');
const buttons = document.querySelectorAll('input[type="button"]');
const info = document.querySelector('.info');
// Création de l'historique
let historique = [];
let operation = "";
// Création d'un conteneur pour l'historique si besoin
let histoDiv = document.querySelector('.historique');
if (!histoDiv) {
    histoDiv = document.createElement('div');
    histoDiv.className = 'historique';
    histoDiv.style.background = '#232323';
    histoDiv.style.color = '#fff';
    histoDiv.style.borderRadius = '10px';
    histoDiv.style.margin = '20px auto';
    histoDiv.style.padding = '10px 20px';
    histoDiv.style.maxHeight = '200px';
    histoDiv.style.overflowY = 'auto';
    histoDiv.innerHTML = "<b>Historique</b><hr>";
    document.querySelector('.calculatrice').appendChild(histoDiv);
}
// Fonction pour afficher l'historique
function afficherHistorique() {
    histoDiv.innerHTML = "<b>Historique</b><hr>" + historique.map(h => `<div>${h}</div>`).join('');
}
// Fonction pour évaluer l'expression
function calculer(expr) {
    try {
        // Remplacement des symboles
        expr = expr.replace(/×/g, '*').replace(/÷/g, '/').replace(/,/g, '.');
        // Gestion des entiers relatifs
        let res = eval(expr);
        return res;
    } catch {
        return "Erreur";
    }
}
// Gestion des boutons
buttons.forEach(btn => {
    btn.addEventListener('click', function() {
        let val = this.value;
        if (val === "=") {
            if (fenetre.value.trim() === "") return;
            let resultat = calculer(fenetre.value);
            historique.unshift(`${fenetre.value} = ${resultat}`);
            if (historique.length > 10) historique.pop();
            afficherHistorique();
            fenetre.value = resultat;
        } else if (val === "D") {
            // Suppression du dernier caractère
            fenetre.value = fenetre.value.slice(0, -1);
        } else if (val === "+/_") {
            // Changement de signe du dernier nombre
            let match = fenetre.value.match(/(-?\\d+\\.?\\d*)$/);
            if (match) {
                let num = match[0];
                let start = fenetre.value.lastIndexOf(num);
                let newNum = num.startsWith('-') ? num.slice(1) : '-' + num;
                fenetre.value = fenetre.value.slice(0, start) + newNum;
            }
        } else {
            fenetre.value += val;
        }
    });
});
// Gestion de l'historique
