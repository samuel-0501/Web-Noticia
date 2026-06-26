document.addEventListener('DOMContentLoaded', () => {
    const btnFechar = document.getElementById('btn-fechar-pub');
    const blocoPub = document.getElementById('bloco-publicidade');

    if (btnFechar && blocoPub) {
        btnFechar.addEventListener('click', () => {
            // Aplica um efeito de fade-out suave antes de sumir com o bloco
            blocoPub.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
            blocoPub.style.opacity = '0';
            blocoPub.style.transform = 'translateY(10px)';
            
            setTimeout(() => {
                blocoPub.style.display = 'none';
            }, 400);
        });
    }
});
