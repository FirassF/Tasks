let produit = {
    nom: "tapis volant" ,
    prix: "104.59",
    quantité: 25,
    categorie: "Mystique"
}
console.log(produit.nom)
console.log(produit.prix)
console.log(produit.quantité)
console.log(produit.categorie)
console.log(Number(produit.prix))
console.log(Number(produit.prix))
let a = produit.quantité
let b = Number(produit.prix)
console.log(a*b)
if (produit.quantité!= 0) {
    console.log("Availabale")
} else console.log("Out of stock")
console.log(typeof(produit.nom))
console.log(typeof(produit.prix))
console.log(typeof(Number(produit.prix)))
console.log(typeof(produit.categorie))
