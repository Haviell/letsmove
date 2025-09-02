// Funções compartilhadas
document.addEventListener('DOMContentLoaded', function() {
    // Ativação dos botões de opção
    const optionButtons = document.querySelectorAll('.btn-option');
    optionButtons.forEach(button => {
        button.addEventListener('click', function() {
            const group = this.parentElement;
            group.querySelectorAll('.btn-option').forEach(btn => {
                btn.classList.remove('active');
            });
            this.classList.add('active');
        });
    });

    // Cálculo da média (será usado em fechamento.html)
    window.calcularMedia = function(avBimestral, aulaPratica, tarefaSP) {
        const media = (avBimestral * 0.6) + (aulaPratica * 0.2) + (tarefaSP * 0.2);
        return Math.round(media * 10) / 10; // Arredonda para 1 casa decimal
    };

    // Sistema de pontuação para aula prática e tarefa SP
    window.calcularPontos = function(nota) {
        return nota >= 7 ? 2 : 1;
    };
});