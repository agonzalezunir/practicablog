document.querySelectorAll('.toggle-btn').forEach(button => {
    button.addEventListener('click', () => {
        const content = button.previousElementSibling;
        content.classList.toggle('show');

        if (content.classList.contains('show')) {
            button.textContent = "Leer menos";
        } else {
            button.textContent = "Leer más";
        }
    });
});
