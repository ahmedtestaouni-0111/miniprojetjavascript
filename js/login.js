const API_URL =
"https://670ed5b73e7151861655eaa3.mockapi.io/Stagiaire";

let rememberUser =
JSON.parse(
    localStorage.getItem("rememberUser")
);

if(rememberUser){

    sessionStorage.setItem(
        "user",
        JSON.stringify(rememberUser)
    );

    location.href = "index.html";
}

function login(){

    let username =
    document.getElementById("username").value;

    let password =
    document.getElementById("password").value;

    let error =
    document.getElementById("error");

    error.innerHTML = "";

    if(username == "" || password == ""){

        error.innerHTML =
        "Tous les champs sont obligatoires.";

        return;
    }

    fetch(API_URL)

    .then(res => res.json())

    .then(users => {

        let user = users.find(u =>

            u.pseudo == username &&
            u.MotDePasse == password

        );

        if(user){

            sessionStorage.setItem(
                "user",
                JSON.stringify(user)
            );

            if(
                document.getElementById("remember").checked
            ){

                localStorage.setItem(
                    "rememberUser",
                    JSON.stringify(user)
                );
            }

            location.href = "index.html";
        }
        else{

            error.innerHTML =
            "Utilisateur incorrect.";
        }

    })

    .catch(() => {

        error.innerHTML =
        "Erreur serveur.";

    });

}