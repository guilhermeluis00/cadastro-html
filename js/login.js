document.getElementById("btnlogin").addEventListener("click", login);

async function login() {
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    try {
        const resposta = await fetch("https://127.0.0.1:5500/login.html", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                email: email,
                password: password
            })
        });

        const dados = await resposta.json();

        console.log(dados);

        alert("Login realizado!");

        //Token JWT
        if (dados.access_token) {
            localStorage.setItem("token", dados.access_token);
        }

    } catch (erro) {
        console.error("Erro:", erro);
        alert("Erro no login");
    }
}