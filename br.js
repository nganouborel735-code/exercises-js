const listedesnote = [
    10,
    20,
    30,
    40,
    15,
    "30",
    false, [],
    {},
    null,
    undefined,
];
console.table(listedesnote);
console.log(listedesnote[10]);
listedesnote.push(25);
console.table(listedesnote);
listedesnote.pop();
console.table(listedesnote);
listedesnote.forEach(function(valeur, index) {
    console.log("A l' index" + (index + 1) + " j ai la valeur:" + valeur);
});
console.log("\n\n\n\---------map-------\n\n\n");
const liste = [1, 8, 19, 59, 40];
const triplelist = liste.map(function(valeur) {
    let operation = valeur * 3;
    operation = operation * 10;
    operation = operation / 4;
    return operation;
});
console.log("Initial", liste);
console.log("final", triplelist);
//filter
const listefiltree = listedesnote.filter(function(valeur) {
    return typeof valeur ===
        "number" && valeur % 2 === 0;

})
console.log(listefiltree);
listedesnote.unshift(500);
console.table(listedesnote);
listedesnote.shift();
console.table(listedesnote);
for (let i = 0; i < listedesnote.length; i++) {
    console.log(listedesnote[i]);
}
let double = listedesnote.map(n => n * 2);
console.log(listedesnote);

function estmajeur(age) {
    return age >= 18;
}
console.log(estmajeur(18));

function noteteste(note) {
    if (note >= 10) {
        return "valider";
    } else {
        return "echec";
    }
}
console.log(noteteste(10));

function masimum2(a, b) {
    if (a > b) {
        return (a);
    } else {
        return (b);
    }
}
console.log(masimum2(15, 11));

function calculer(a, b, operation) {
    if (operation === "+") {
        return a + b;
    } else
    if (operation === "-") {
        return a - b;
    } else
    if (operation === "*") {
        return a * b;
    } else
    if (operation === "/") {
        if (b === 0) {
            return "erreur : division par 0";
        }
        return a / b;
    } else {
        return "operation invalide";
    }
}
console.log(calculer(5, 6, "+"));

function triangle(a, b, c) {
    if (a == b && b == c) {
        return " equilateral";
    } else if (a == b || a == c || b == c) {
        return "scalene";
    } else if (a != b & a != c & b != c);
}
console.log(triangle(2, 2, 2));

function mentionBac(moyenne) {
    if (moyenne < 10) {
        return "recale";
    } else if (moyenne <= 11) {
        return "moyen";
    } else if (moyenne <= 13) {
        return "assez bien"
    } else if (moyenne <= 15) {
        return "bien"
    } else if (moyenne > 15 & moyenne <= 20) {
        return "tres bien";
    }
}
console.log(mentionBac(20));

function anneebissextile(annee) {
    if ((annee % 4 === 0 && annee % 100 !== 0) || (annee % 400 === 0)) {
        return "true";
    } else {
        return "false";
    }
}
console.log(anneebissextile(2026));

function fizzbuzz(n) {
    if (n % 3 === 0 & n % 5 === 0) {
        return "fizzbuzz";
    } else if (n % 3 === 0) {
        return "fizz";
    } else if (n % 5 === 0) {
        return "buzz";
    } else {
        return "n";
    }
}
console.log(fizzbuzz(15));

function prixbillet(age, estetudiant) {
    if (age < 12) {
        return "5$";
    } else if (age <= 25 & estetudiant === true) {
        return "6$";
    } else if (age <= 25) {
        return "8$"
    } else if (age > 15) {
        return "10$"
    } else if (age >= 65) {
        return "7$";
    }
}
console.log(prixbillet(17, true));