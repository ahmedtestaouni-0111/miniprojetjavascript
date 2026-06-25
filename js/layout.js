const API_URL =
"https://670ed5b73e7151861655eaa3.mockapi.io/Stagiaire";

let user =
JSON.parse(
    sessionStorage.getItem("user")
);

if(!user){

    location.href =
    "login.html";
}

const menu =
document.getElementById("menu");

const content =
document.getElementById("content");

document.getElementById("fullname")
.innerHTML =
user.nom + " " + user.prenom;

document.body.style.backgroundColor =
user.couleur;



if(user.admin){

    menu.innerHTML = `

    <a href="#" onclick="accueil()">
        🏠 Accueil
    </a>

    <a href="#" onclick="profil()">
        👤 Profil
    </a>

    <a href="#" onclick="couleur()">
        🎨 Couleur
    </a>

    <a href="#" onclick="liste()">
        👥 Utilisateurs
    </a>

    <a href="#" onclick="ajouter()">
        ➕ Ajouter
    </a>

    `;
}
else{

    menu.innerHTML = `

    <a href="#" onclick="accueil()">
        🏠 Accueil
    </a>

    <a href="#" onclick="profil()">
        👤 Profil
    </a>

    <a href="#" onclick="couleur()">
        🎨 Couleur
    </a>

    `;
}



function accueil(){

    content.innerHTML = `

    <div class="card">

        <h2>
            Bienvenue ${user.nom}
        </h2>

        <br>

       

    </div>

    `;
}



function profil(){

    content.innerHTML = `

    <div class="card">

        <h2>Mon Profil</h2>

        <br>

        <p><b>Nom :</b> ${user.nom}</p>

        <p><b>Prénom :</b> ${user.prenom}</p>

        <p><b>Age :</b> ${user.age}</p>

        <p><b>Pseudo :</b> ${user.pseudo}</p>

    </div>

    `;
}


function couleur(){

    content.innerHTML = `

    <div class="card">

        <h2>Changer couleur</h2>

        <br>

        <select id="newColor">

            <option value="white">Blanc</option>
            <option value="lightblue">Bleu</option>
            <option value="lightgreen">Vert</option>
            <option value="lightyellow">Jaune</option>

        </select>

        <br><br>

        <button onclick="saveColor()">
            Enregistrer
        </button>

    </div>

    `;
}

function saveColor(){

    user.couleur =
    newColor.value;

    sessionStorage.setItem(
        "user",
        JSON.stringify(user)
    );

    document.body.style.backgroundColor =
    user.couleur;

    alert("Couleur enregistrée.");
}


function ajouter(){

    if(!user.admin){

        alert("Accès refusé.");
        return;
    }

    content.innerHTML = `

    <div class="card">

        <h2>Ajouter utilisateur</h2>

        <br>

        <input
        id="nomAjout"
        placeholder="Nom">

        <input
        id="ageAjout"
        placeholder="Age">

        <br>

        <button onclick="saveUser()">
            Ajouter
        </button>

    </div>

    `;
}

function saveUser(){

    fetch(API_URL,{

        method:"POST",

        headers:{
            "Content-Type":"application/json"
        },

        body:JSON.stringify({

            nom: nomAjout.value,

            age: ageAjout.value

        })

    })

    .then(() => {

        alert(
            "Utilisateur ajouté."
        );

        liste();

    })

    .catch(() => {

        alert(
            "Erreur serveur."
        );

    });

}


function liste(){

    if(!user.admin){

        alert("Accès refusé.");
        return;
    }

    fetch(API_URL)

    .then(res => res.json())

    .then(users => {

        let html = `

        <div class="card">

        <h2>Liste utilisateurs</h2>

        <br>

        <table>

        <tr>

            <th>ID</th>
            <th>Nom</th>
            <th>Age</th>
            <th>Actions</th>

        </tr>

        `;

        users.forEach(u => {

            html += `

            <tr>

                <td>${u.id}</td>

                <td>${u.nom}</td>

                <td>${u.age}</td>

                <td>

                    <button onclick="details(${u.id})">
                        Détails
                    </button>

                    <button onclick="modifier(${u.id})">
                        Modifier
                    </button>

                    <button onclick="supprimer(${u.id})">
                        Supprimer
                    </button>

                </td>

            </tr>

            `;
        });

        html += `
        </table>
        </div>
        `;

        content.innerHTML = html;

    })

    .catch(() => {

        alert(
            "Erreur chargement."
        );

    });

}



function details(id){

    fetch(API_URL + "/" + id)

    .then(res => res.json())

    .then(u => {

        content.innerHTML = `

        <div class="card">

            <h2>Détails</h2>

            <br>

            <p>ID : ${u.id}</p>

            <p>Nom : ${u.nom}</p>

            <p>Age : ${u.age}</p>

        </div>

        `;
    });

}



function modifier(id){

    fetch(API_URL + "/" + id)

    .then(res => res.json())

    .then(u => {

        content.innerHTML = `

        <div class="card">

            <h2>Modifier</h2>

            <br>

            <input
            id="nomEdit"
            value="${u.nom}">

            <input
            id="ageEdit"
            value="${u.age}">

            <br>

            <button onclick="updateUser(${u.id})">
                Modifier
            </button>

        </div>

        `;
    });

}

function updateUser(id){

    fetch(API_URL + "/" + id,{

        method:"PUT",

        headers:{
            "Content-Type":"application/json"
        },

        body:JSON.stringify({

            nom: nomEdit.value,

            age: ageEdit.value

        })

    })

    .then(() => {

        alert(
            "Utilisateur modifié."
        );

        liste();

    });

}

function supprimer(id){

    if(confirm(
        "Voulez-vous supprimer ?"
    )){

        fetch(API_URL + "/" + id,{

            method:"DELETE"

        })

        .then(() => {

            alert(
                "Utilisateur supprimé."
            );

            liste();

        });

    }

}

/* LOGOUT */

function logout(){

    sessionStorage.clear();

    localStorage.removeItem(
        "rememberUser"
    );

    location.href =
    "login.html";
}

accueil();