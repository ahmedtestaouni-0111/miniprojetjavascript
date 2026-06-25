const API_URL =
"https://670ed5b73e7151861655eaa3.mockapi.io/Stagiaire";

function save() {

    let error =
    document.getElementById("error");

    error.innerHTML = "";

    let nomValue =
    document.getElementById("nom").value.trim();

    let prenomValue =
    document.getElementById("prenom").value.trim();

    let ageValue =
    document.getElementById("age").value;

    let pseudoValue =
    document.getElementById("pseudo").value.trim();

    let pass =
    document.getElementById("password").value;

    let confirmPass =
    document.getElementById("confirm").value;

    let couleurValue =
    document.getElementById("couleur").value;

    let adminValue =
    document.getElementById("admin").checked;

    /* Champs obligatoires */

    if (
        nomValue === "" ||
        prenomValue === "" ||
        ageValue === "" ||
        pseudoValue === "" ||
        pass === "" ||
        confirmPass === ""
    ) {

        error.innerHTML =
        "Tous les champs sont obligatoires.";

        return;
    }

    /* Age */

    if (ageValue < 18) {

        error.innerHTML =
        "L'âge doit être supérieur à 18 ans.";

        return;
    }

  

    if (pass !== confirmPass) {

        error.innerHTML =
        "Les mots de passe ne correspondent pas.";

        return;
    }



    if (pass.length < 8) {

        error.innerHTML =
        "Le mot de passe doit contenir 8 caractères minimum.";

        return;
    }



    if (!/[A-Z]/.test(pass)) {

        error.innerHTML =
        "Le mot de passe doit contenir une majuscule.";

        return;
    }



    if (!/[a-z]/.test(pass)) {

        error.innerHTML =
        "Le mot de passe doit contenir une minuscule.";

        return;
    }

    /* Chiffre */

    if (!/[0-9]/.test(pass)) {

        error.innerHTML =
        "Le mot de passe doit contenir un chiffre.";

        return;
    }

  

    if (!/[!@#$%^&*(),.?":{}|<>]/.test(pass)) {

        error.innerHTML =
        "Le mot de passe doit contenir un caractère spécial.";

        return;
    }

    let user = {

        nom: nomValue,

        prenom: prenomValue,

        age: ageValue,

        pseudo: pseudoValue,

        MotDePasse: pass,

        couleur: couleurValue,

        admin: adminValue
    };

    fetch(API_URL, {

        method: "POST",

        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify(user)

    })

    .then(() => {

        alert("Compte créé avec succès.");

        location.href = "login.html";

    })

    .catch(() => {

        error.innerHTML =
        "Erreur serveur.";

    });

}