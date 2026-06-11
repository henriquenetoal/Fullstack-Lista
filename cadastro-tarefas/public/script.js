async function carregarTarefas() {
    const resposta = await fetch('/tarefas');
    const tarefas = await resposta.json();

    const lista = document.getElementById('lista-tarefas');
    lista.innerHTML = '';

    tarefas.forEach(tarefa => {
        const item = document.createElement('li');
        item.innerHTML = `
            ${tarefa.descricao}
            <button onclick="excluirTarefa(${tarefa.id})">Excluir</button>
        `;
        lista.appendChild(item);
    });
}

async function adicionarTarefa() {
    const input = document.getElementById('descricao');
    const descricao = input.value;

    if (!descricao) {
        alert('Digite uma tarefa');
        return;
    }

    await fetch('/tarefas', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({ descricao })
    });

    input.value = '';
    carregarTarefas();
}

async function excluirTarefa(id) {
    await fetch(`/tarefas/${id}`, {
        method: 'DELETE'
    });

    carregarTarefas();
}

carregarTarefas();