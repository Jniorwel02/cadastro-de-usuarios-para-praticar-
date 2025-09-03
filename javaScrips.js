const form = document.getElementById('formCadastro');
const lista = document.getElementById('listaUsuarios');

let usuarios = JSON.parse(localStorage.getItem('usuarios')) || [];

function renderUsuarios() {
    lista.innerHTML = '';
    usuarios.forEach((u, index) => {
        const li = document.createElement('li');
        li.textContent = `${u.nome} - ${u.celular}`;
        lista.appendChild(li);
    });
}

form.addEventListener('submit', (e) => {
    

    const nome = document.getElementById('nome').value.trim();
    const celular = document.getElementById('Celular').value.trim();

    if (nome && telefone) {
        usuarios.push({ nome, celular });

        localStorage.setItem('usuarios', JSON.stringify(usuarios));

        renderUsuarios();

        form.reset();
    }
});
renderUsuarios();