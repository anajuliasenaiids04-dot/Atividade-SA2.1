 // Seleção do elemento no DOM através do ID
const caixa = document.getElementById('caixa-magica');

// Variável de controlo para o tamanho (Inicia nos 300px definidos no CSS)
let tamanhoAtual = 300;

// Ouvinte de evento global para capturar as teclas pressionadas na janela (window)
window.addEventListener('keydown', (evento) => {
    // Obtém o valor da tecla e transforma em maiúscula para evitar erros de CapsLock
    const tecla = evento.key.toUpperCase();

    // -------------------------------------------------------------
    // DESAFIO EXTRA (100 PONTOS): Qualquer tecla deixa a caixa em branco
    // -------------------------------------------------------------
    // Reset automático efetuado instantaneamente ao carregar em qualquer tecla
    caixa.style.backgroundColor = 'white';
    caixa.style.color = '#000000';
    caixa.innerText = '';

    // Escreve o nome da tecla pressionada na caixa (Tratamento especial para a barra de espaço)
    if (evento.key === ' ') {
        caixa.innerText = 'ESPAÇO';
    } else {
        caixa.innerText = evento.key;
    }

    // -------------------------------------------------------------
    // REQUISITOS PRINCIPAIS E DESAFIO EXTRA DE 90 PONTOS
    // -------------------------------------------------------------
    switch (tecla) {
        case 'R':
            // Tecla R: Fundo Vermelho (Texto a branco para contraste)
            caixa.style.backgroundColor = 'red';
            caixa.style.color = 'white';
            break;

        case 'G':
            // Tecla G: Fundo Verde
            caixa.style.backgroundColor = 'green';
            caixa.style.color = 'white';
            break;

        case 'B':
            // Tecla B: Fundo Azul
            caixa.style.backgroundColor = 'blue';
            caixa.style.color = 'white';
            break;

        case 'ENTER':
            // Enter: Aumenta o tamanho da caixa (Limite máximo de segurança: 550px)
            evento.preventDefault(); // Evita que a página faça scroll indesejado
            if (tamanhoAtual < 550) {
                tamanhoAtual += 20;
                caixa.style.width = tamanhoAtual + 'px';
                caixa.style.height = tamanhoAtual + 'px';
            }
            break;

        case 'SHIFT':
            // -------------------------------------------------------------
            // DESAFIO EXTRA (90 PONTOS): Apertar Shift diminui a caixa
            // -------------------------------------------------------------
            // Shift: Diminui a caixa (Limite mínimo de segurança: 100px para não desaparecer)
            if (tamanhoAtual > 100) {
                tamanhoAtual -= 20;
                caixa.style.width = tamanhoAtual + 'px';
                caixa.style.height = tamanhoAtual + 'px';
            }
            break;

        case 'BACKSPACE':
            // Backspace: Apaga o texto de dentro da caixa
            evento.preventDefault();
            caixa.innerText = '';
            break;
        
        default:
            // Qualquer outra tecla não configurada mantém o comportamento dos 100 pontos:
            // O fundo reseta para branco e limpa o estilo anterior, mostrando apenas o caractere.
            break;
    }
});