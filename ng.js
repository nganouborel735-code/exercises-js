let texte ="bonjour borel";
let nouveau = texte.replace("borel","orlan");
console.log(nouveau);

let teste= "pomme,banane, tomate,orange";
let tableau = teste.split(",");
console.log(tableau);

const mot="bonsoir";
console.log(mot.substring(3,7));
let mots="le chat dort:";
nouveau = mots.replace("chat","chien");
console.log(nouveau);

const diviser="a,b,c";
console.log(diviser.split(","))

const espace=" hello ";
console.log(espace.trim());

let inverse="borel";
let etape1=inverse.split("");
console.log(etape1);
let etape2=etape1.reverse();
console.log(etape2);
let etape3=etape2.join("");
console.log(etape3);

function numero(num){
  let visible =
  num.slice(-4);
  let masque =
  "*".repeat(num.length -4);
  return masque+visible;
}
console.log(numero("1234-5678-9012-3456"));


let pt= "hello word";
let resultat = pt.toUpperCase();
console.log(resultat)

function pluslong(phrase){
  return phrase.split(" ").reduce((a,b) => a.length > b.length ? a : b);
}
console.log(pluslong("le chat dort profondement"));

function gmotpasse(){
  let caracteres = 
  "qewrtyuiopasdfghjklzcvbnm1234567890";
  let motdepasse = "";
  for(let i = 0;i< 8;i++){
    let randominde = 
    Math.floor(Math.random()*
    caracteres.length);
    motdepasse+=
    caracteres[randominde];
  }
  return motdepasse;
}
console.log(gmotpasse());

function validation(email){
  let regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/; 
return regex.test(email);
}
let email = "user@example.com";
if (validation(email)){
  console.log("✔");
}else{
  console.log("❌");
}
