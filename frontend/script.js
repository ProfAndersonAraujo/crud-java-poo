const API_URL = "http://localhost:8080/usuarios";

const form = document.getElementById("formUsuario");

const lista = document.getElementById("listaUsuarios");

// LISTAR USUÁRIOS
async function listarUsuarios() {

    const resposta = await fetch(API_URL);

    const usuarios = await resposta.json();

    lista.innerHTML = "";

    usuarios.forEach(usuario => {

        lista.innerHTML += `
            <tr>
                <td>${usuario.id}</td>
                <td>${usuario.nome}</td>
                <td>${usuario.email}</td>
                <td>${usuario.telefone || ""}</td>

                <td>
                    <button onclick="editarUsuario(${usuario.id})">
                        Editar
                    </button>

                    <button onclick="excluirUsuario(${usuario.id})">
                        Excluir
                    </button>
                </td>
            </tr>
        `;
    });
}

// CADASTRAR E ATUALIZAR
form.addEventListener("submit", async function(event) {

    event.preventDefault();

    const id = document.getElementById("id").value;

    const usuario = {
        nome: document.getElementById("nome").value,
        email: document.getElementById("email").value,
        telefone: document.getElementById("telefone").value
    };

    const metodo = id ? "PUT" : "POST";

    const url = id ? `${API_URL}/${id}` : API_URL;

    const resposta = await fetch(url, {
        method: metodo,
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(usuario)
    });

    if (!resposta.ok) {
        alert("Erro ao salvar usuário!");
        return;
    }

    alert("Usuário salvo com sucesso!");

    form.reset();

    document.getElementById("id").value = "";

    document.getElementById("btnSalvar").textContent = "Cadastrar";

    listarUsuarios();
});

// EDITAR USUÁRIO
async function editarUsuario(id) {

    const resposta = await fetch(`${API_URL}/${id}`);

    if (!resposta.ok) {
        alert("Erro ao buscar usuário!");
        return;
    }

    const usuario = await resposta.json();

    document.getElementById("id").value = usuario.id;
    document.getElementById("nome").value = usuario.nome;
    document.getElementById("email").value = usuario.email;
    document.getElementById("telefone").value = usuario.telefone || "";

    document.getElementById("btnSalvar").textContent = "Atualizar";
}

// EXCLUIR USUÁRIO
async function excluirUsuario(id) {

    if (!confirm("Deseja realmente excluir este usuário?")) {
        return;
    }

    const resposta = await fetch(`${API_URL}/${id}`, {
        method: "DELETE"
    });

    if (!resposta.ok) {
        alert("Erro ao excluir usuário!");
        return;
    }

    alert("Usuário excluído com sucesso!");

    listarUsuarios();
}

// INICIALIZAÇÃO
listarUsuarios();