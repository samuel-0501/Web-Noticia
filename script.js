// Adiciona interatividade básica à página de notícias
document.addEventListener('DOMContentLoaded', () => {
    const btnFechar = document.getElementById('btn-fechar-pub');
    const blocoPub = document.querySelector('.publicidade');

    if (btnFechar && blocoPub) {
        btnFechar.addEventListener('click', () => {
            blocoPub.style.display = 'none';
            console.log('O anúncio de publicidade foi fechado pelo utilizador.');
        });
    }
});
