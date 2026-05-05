// ------- variáveis globais -------
const formProduto = document.querySelector("#form-produto");
const tabelaProdutos = document.querySelector("#tabela-produtos");
const modalEditar = document.querySelector("#modal-editar");
const btnCancelarEdicao = document.querySelector("#btn-cancelar-edicao");
const btnSalvarEdicao = document.querySelector("#btn-salvar-edicao");
const toast = document.querySelector("#toast");
const selectCategoria = document.querySelector("#produto-categoria");
const selectEditCategoria = document.querySelector("#edit-categoria");

const urlProdutos = "http://localhost:8000/produtos";
const urlCategorias = "http://localhost:8000/categorias";

function mostrarToast(mensagem, erro = false) {
    toast.textContent = mensagem;
    toast.className = `toast ${erro ? "error" : "success"} show`;
    setTimeout(() => toast.classList.remove("show"), 3000);
}

async function carregarCategorias() {
    try {
        const res = await fetch(urlCategorias);
        const data = await res.json();

        const opcoes = data.categorias
            .map((cat) => `<option value="${cat.id_categoria}">${cat.descricao}</option>`)
            .join("");

        const placeholder = `<option value="">Selecione...</option>`;
        selectCategoria.innerHTML = placeholder + opcoes;
        selectEditCategoria.innerHTML = placeholder + opcoes;
    } catch (error) {
        mostrarToast("Erro ao carregar categorias: " + error.message, true);
    }
}

function criarLinhaProduto(produto) {
    const tr = document.createElement("tr");
    tr.innerHTML = `
    <td>${produto.id_produto}</td>
    <td>${produto.nome}</td>
    <td>R$ ${Number(produto.valorProduto).toFixed(2)}</td>
    <td>${produto.id_categoriaFK}</td>
    <td class="actions">
      <button class="btn btn-warning btn-editar"
        data-id="${produto.id_produto}"
        data-nome="${produto.nome}"
        data-valor="${produto.valorProduto}"
        data-categoria="${produto.id_categoriaFK}">Editar</button>
      <button class="btn btn-danger btn-deletar" data-id="${produto.id_produto}">Excluir</button>
    </td>
  `;
    return tr;
}

async function carregarProdutos() {
    try {
        const res = await fetch(urlProdutos);
        const data = await res.json();

        tabelaProdutos.innerHTML = "";

        if (!data.produtos || data.produtos.length === 0) {
            tabelaProdutos.innerHTML = `<tr><td colspan="5" class="empty-msg">Nenhum produto cadastrado.</td></tr>`;
            return;
        }

        data.produtos.forEach((produto) => {
            tabelaProdutos.appendChild(criarLinhaProduto(produto));
        });
    } catch (error) {
        tabelaProdutos.innerHTML = `<tr><td colspan="5" class="empty-msg">Erro ao carregar produtos.</td></tr>`;
        mostrarToast("Erro ao carregar produtos: " + error.message, true);
    }
}

// ------- POST -------
formProduto.addEventListener("submit", async (event) => {
    event.preventDefault();

    const body = {
        nome: document.querySelector("#produto-nome").value,
        valor: Number.parseFloat(document.querySelector("#produto-valor").value),
        idCategoria: Number.parseInt(document.querySelector("#produto-categoria").value, 10),
    };

    try {
        const res = await fetch(urlProdutos, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(body),
        });
        await res.json();

        mostrarToast("Produto cadastrado com sucesso!");
        formProduto.reset();
        selectCategoria.value = "";
        await carregarProdutos();
    } catch (error) {
        mostrarToast("Erro ao cadastrar produto: " + error.message, true);
    }
});

// ------- modal editar -------
function abrirModal(id, nome, valor, categoriaId) {
    document.querySelector("#edit-id").value = id;
    document.querySelector("#edit-nome").value = nome;
    document.querySelector("#edit-valor").value = valor;
    document.querySelector("#edit-categoria").value = categoriaId;
    modalEditar.classList.add("open");
}

function fecharModal() {
    modalEditar.classList.remove("open");
}

btnCancelarEdicao.addEventListener("click", fecharModal);

modalEditar.addEventListener("click", (event) => {
    if (event.target === modalEditar) fecharModal();
});

// ------- PUT -------
btnSalvarEdicao.addEventListener("click", async () => {
    const id = document.querySelector("#edit-id").value;
    const body = {
        nome: document.querySelector("#edit-nome").value,
        valor: Number.parseFloat(document.querySelector("#edit-valor").value),
        idCategoria: Number.parseInt(document.querySelector("#edit-categoria").value, 10),
    };

    try {
        const res = await fetch(`${urlProdutos}?id=${id}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(body),
        });
        await res.json();

        mostrarToast("Produto atualizado com sucesso!");
        fecharModal();
        await carregarProdutos();
    } catch (error) {
        mostrarToast("Erro ao atualizar produto: " + error.message, true);
    }
});

// ------- DELETE (event delegation) -------
tabelaProdutos.addEventListener("click", async (event) => {
    if (event.target.classList.contains("btn-editar")) {
        const { id, nome, valor, categoria } = event.target.dataset;
        abrirModal(id, nome, valor, categoria);
    }

    if (event.target.classList.contains("btn-deletar")) {
        const id = event.target.dataset.id;

        try {
            const res = await fetch(`${urlProdutos}?id=${id}`, { method: "DELETE" });
            await res.json();

            mostrarToast("Produto excluído com sucesso!");
            await carregarProdutos();
        } catch (error) {
            mostrarToast("Erro ao excluir produto: " + error.message, true);
        }
    }
});

// ------- inicialização -------
await carregarCategorias();
await carregarProdutos();
