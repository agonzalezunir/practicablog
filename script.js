    document.querySelectorAll('.toggle').forEach(boton => {
    boton.addEventListener('click', () => {
        const textoExtra = boton.previousElementSibling.querySelector('.mas');
        if (textoExtra.style.display === 'inline') {
            textoExtra.style.display = 'none';
            boton.textContent = 'Ver más';
        } else {
            textoExtra.style.display = 'inline';
            boton.textContent = 'Ver menos';
        }
    });
});
