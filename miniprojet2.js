const prompt = require("prompt-sync")(); 
let tâches=[] 
let icompt=1 

function ajouterTâche(description) {  
    let tâche={
        i: icompt,
        description:description,
        complete:false,
    }
 tâches.push( tâche);
 icompt++;
 } ajouterTâche()
function listetâche(){
    if(tâches.lenght===0){
        console.log("pas tache")
    }else{
        console.log("liste des taches:")
        for (let i = 0; i < tâches.length; i++) {
            tache=tâches[i];
         console.log("i:", tâches.i, "description:", tâches.description, "Complétée:", tâches.complete);
        }
    }
}listetâche()
function deletetache(id){        
    let indice = -1;    
    for (let i = 0; i < tâches.length; i++) {
        if (tâches[i].id === id) {
            indice = i;
            break;
        }
    }
    if(indice!==-1){
        tâches.splice(indice,1);
        console.log("Tâche id ", id, "supprimee.");
    }else{
        console.log("Tâche id ", id, "non trouvee.");
    }
} deletetache()
//Rechercher une tâche 
for (let i = 0; i < tâches.length; i++) {
 console.log(tâches[i].description);
  function trouvertâche(description, tâches) {
 return tâches.find(tâches => tâches.description === description);
    }
  } trouvertâche()
function modifierTâche(id, nouvelleDescription) {
    let tâche = tâches.find(t => t.id === id);
    if (tâche) {
        tâche.description = nouvelleDescription;
        console.log("Tâche id", id, "modifiée avec succès.");
    } else {
        console.log("Tâche id", id, "non trouvée.");
    }
}modifierTâche()
function afficherleMenu(){
    console.log("Menu:");
    console.log ("1. Ajouter une tache");
    console.log("2. Lister les taches");
    console.log("3. supprimer une tache");
    console.log("4. Marquer une tache comme complétée");
    console.log("5. Rechercher une tache ");
    console.log("6. modifier une tache");
    console.log("0. Quitter "); 
}


  





// const tâches=[
//   {titre:"variable",description:"1:declaration des variable " },
//   {titre:"boucle",description:"2:utilser les boucles " },
//   {titre :"tableau",description:"3:coder avec les tableau" },
//   {titre :"objet",description:"4:coder avec les objetes"  },
// ];
// //  Afficher les tâches 
// for (let i = 0; i < tâches.length; i++) {
//   console.log(tâches[i].description);
// }
// //tâches.forEach(tâche => {
//   //console.log(tâche.description);
// //});

// // ajoute une tache 
// function ajouterTâche(titre, description) {
//   tâches.push({ titre, description });
//  } console.log("titre:fonction", " description: coder avec les fonctions");
//  ajouterTâche()

//  //Rechercher une tâche 
// //  for (let i = 0; i < tâches.length; i++) {
// //   console.log(tâches[i].titre);
// //  function trouvertâches(titre){
// //     function trouvertâches(titre, tâches) {
// //   return tâches.find(tâches => tâches.titre === titre);
// //     }
// //  } 
// // }
// function trouverTâche(titre) {
//   return tâches.find(tâche => tâche.titre === titre);
// } const resultat = trouverTâche("boucle");
// console.log(resultat); // Affiche l'objet correspondant
//  //Modifier une tâche 
//  function modifierTâche(titre, nouvelleDescription) {
//   const tâche = tâches.find(t => t.titre === titre);
//   if (tâche) {
//     tâche.description = nouvelleDescription;
//     console.log(`Tâche "${titre}" modifiée avec succès.`);
//   } else {
//     console.log(`Tâche "${titre}" non trouvée.`);
//   }
// }modifierTâche("boucle", "2: utiliser les boucles efficacement");


 
