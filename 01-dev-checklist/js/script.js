//pegar todos os checkboxes
const checkboxes = document.querySelectorAll('input[type="checkbox"]');

//carregar estado salvo
checkboxes.forEach((checkbox) => {
    const valorSalvo = localStorage.getItem(checkbox.id);
    if (valorSalvo === "true") {
        checkbox.checked = true;
    }
});


//salvar quando clicar
checkboxes.forEach((checkbox) => {
    checkbox.addEventListener("change", () => {
        localStorage.setItem(checkbox.id, checkbox.checked);
    });
});