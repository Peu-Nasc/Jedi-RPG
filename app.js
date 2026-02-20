document.addEventListener("DOMContentLoaded", () => {
    // Sistema para preenchimento das bolinhas de Status
    const rows = document.querySelectorAll('.bubbles');

    if(rows.length > 0) {
        rows.forEach(row => {
            const limit = parseInt(row.dataset.limit) || 10;
            
            for (let i = 0; i < limit; i++) {
                const bubble = document.createElement('div');
                bubble.classList.add('bubble');
                // Adiciona o número dentro da bolinha igual à imagem
                bubble.innerText = i + 1; 
                
                bubble.addEventListener('click', () => {
                    const bubbles = row.querySelectorAll('.bubble');
                    bubbles.forEach((b, idx) => {
                        if (idx <= i) b.classList.add('filled');
                        else b.classList.remove('filled');
                    });
                });
                row.appendChild(bubble);
            }
        });
    }
});

document.addEventListener("DOMContentLoaded", () => {
    const navButtons = document.querySelectorAll(".nav-btn");
    const tabs = document.querySelectorAll(".tab-content");

    if (navButtons.length > 0) {
        navButtons.forEach(button => {
            button.addEventListener("click", (e) => {
                // Remove classe ativa de tudo
                tabs.forEach(tab => tab.classList.remove("active"));
                navButtons.forEach(btn => btn.classList.remove("active"));

                // Adiciona classe ativa no alvo clicado
                const targetId = e.currentTarget.getAttribute("data-target");
                document.getElementById(targetId).classList.add("active");
                e.currentTarget.classList.add("active");
            });
        });
    }
});