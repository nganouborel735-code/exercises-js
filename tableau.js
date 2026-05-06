// 1. Somme des notes
let notes = [12, 15, 8, 14];
let somme = notes.reduce((acc, n) => acc + n, 0);
console.log(somme);

// 2. Prix doublés
let prix = [500, 800, 1200];
let doubles = prix.map(p => p * 2);
console.log(doubles)

// 3. Filtrer les produits en stock
let produits = [{ nom: 'A', stock: 5 }, { nom: 'B', stock: 0 }];
let enStock = produits.filter(p => p.stock > 0);
console.log(enStock);
// 4. Meilleure note
let meilleuresNotes = [10, 12, 8, 15];
let max = Math.max(...meilleuresNotes);
console.log(max);
// 5. Liste de courses en phrase
let courses = ['lait', 'oeufs', 'pain'];
let phrase = courses.join(', ');
console.log(phrase);
// 6. Utilisateurs uniques
let users = ['user1', 'user2', 'user1', 'user3'];
let uniques = [...new Set(users)];
console.log(uniques);
// 7. Classer les âges
let ages = [25, 30, 18, 22];
let tries = ages.sort((a, b) => a - b);
console.log(tries);
// 8. Extraire des données
let lettres = ['a', 'b', 'c', 'd', 'e'];
let extrait = lettres.slice(1, 4);
console.log(extrait);
// 10. Aplatir les commandes
let commandes = [
    [1, 2],
    [3, 4]
];
let flat = commandes.flat();
console.log(flat);
// 11. Produits communs
let l1 = ['A', 'B', 'C'];
let l2 = ['B', 'C', 'D'];
let communs = l1.filter(x => l2.includes(x));
console.log(communs);
// 12. Ajouter un produit
let arr = ['A', 'B', 'C'];
arr.push('D');
console.log(arr);
// 13. Supprimer le dernier
arr.pop();
console.log(arr);
// 14. Inverser l'ordre
let inverse = ['A', 'B', 'C'].reverse();
console.log(inverse);
// 15. Trouver un élément
let index = ['A', 'B', 'C'].indexOf('B');
console.log(index);
// 16. Vérifier un élément
let existe = ['A', 'B', 'C'].includes('B');
console.log(existe);
// 17. Afficher les éléments
['A', 'B', 'C'].forEach(el => console.log(el));
// 18. Transformer en texte
let nums = [1, 2, 3];
let textes = nums.map(n => n.toString());
console.log(textes);
// 19. Filtrer les grands
let grands = [1, 2, 3, 4].filter(n => n > 2);
console.log(grands);
// 20. Calculer le total (produit)
let produit = [2, 3, 4].reduce((acc, n) => acc * n, 1);
console.log(produit);
//09. groupe par categorie
const resultat =
    produits.reduce((acc, produit) => {
        const categorie = produit.cat;
        if (!acc[categorie]) {
            acc[categorie] = [];
        }
        acc[categorie].push(produit);
        return acc;
    }, {});
console.log(resultat);