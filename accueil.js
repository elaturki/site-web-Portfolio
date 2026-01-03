let nom = document.getElementById("nom");
let email = document.getElementById("email");
function valide(){
    document.querySelectorAll(".error").forEach((e) => (e.textContent = ""));
    if (nom.value.trim() === "") {
    nom.parentElement.querySelector(".error").textContent =
      "veuillez  remplir ce champ";
 
  }
  if (email.value.trim() === "") {
    email.parentElement.querySelector(".error").textContent =
      "veuillez  remplir ce champ";
    
  }


}