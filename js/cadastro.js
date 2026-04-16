document.getElementById("btncadastro").addEventListener("click", cadastrar);

async function cadastrar() {
    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    try {
        // aqui tem que chamar é o endpoint do cadastro do backend, não a página html
        const resposta = await fetch("https://localhost:8000/users", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                name: name,
                email: email,
                password: password
            })
        });

        const dados = await resposta.json();

        console.log(dados);

        alert("Usuário cadastrado: " + dados.name);

    } catch (erro) {
        console.error("Erro:", erro);
        alert("Erro ao conectar com o servidor");
    }
}