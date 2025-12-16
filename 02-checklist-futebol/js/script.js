//pegar todos os checkboxes
const checkboxes = document.querySelectorAll('input[type="checkbox"]');
const progresso = document.getElementById("progresso");


//função para atualizar progresso
function atualizarProgresso() {
    const total = checkboxes.length;
    let marcados = 0;

    checkboxes.forEach((checkbox) => {
        if (checkbox.checked) {
            marcados++;
        }
    });

    progresso.textContent = `Acompanhamento: ${marcados} de ${total} etapas concluídas`;

}

//carregar estado salvo
checkboxes.forEach((checkbox) => {
    const valorSalvo = localStorage.getItem(checkbox.id);
    if (valorSalvo === "true") {
        checkbox.checked = true;
    }
});

//atualizar progresso ao carregar
atualizarProgresso();


//salvar quando clicar
checkboxes.forEach((checkbox) => {
    checkbox.addEventListener("change", () => {
        localStorage.setItem(checkbox.id, checkbox.checked);
        atualizarProgresso();
    });
});