const WORD_BANK = [
    {
        word: 'COMPUTADOR',
        hint: 'Dispositivo eletrônico usado para processar informações.',
        category: 'Tecnologia'
    },
    {
        word: 'ABACATE',
        hint: 'Fruta verde com caroço grande e polpa cremosa.',
        category: 'Frutas'
    },
    {
        word: 'PIRÂMIDE',
        hint: 'Monumento histórico.',
        category: 'História'
    },
    {
        word: 'VIOLINO',
        hint: 'Instrumento musical de cordas.',
        category: 'Música'
    },
    {
        word: 'OCEANO',
        hint: 'Imensa massa de água salgada que cobre a maior parte da Terra.',
        category: 'Natureza'
    },
    {
        word: 'BIBLIOTECA',
        hint: 'Lugar onde você encontra livros para estudo ou lazer.',
        category: 'Locais'
    },
    {
        word: 'NAVEGADOR',
        hint: 'Software usado para acessar a World Wide Web.',
        category: 'Tecnologia'
    },
    {
        word: 'ALGORITMO',
        hint: 'Sequência de passos lógicos para executar uma tarefa.',
        category: 'Tecnologia'
    },
    {
        word: 'MORANGO',
        hint: 'Fruta pequena e vermelha.',
        category: 'Frutas'
    },
    {
        word: 'MELANCIA',
        hint: 'Fruta grande, verde por fora e vermelha por dentro.',
        category: 'Frutas'
    },
    {
        word: 'CASTELO',
        hint: 'construção medieval.',
        category: 'História'
    },
    {
        word: 'REVOLUÇÃO',
        hint: 'Mudança drástica na estrutura política e social.',
        category: 'História'
    },
    {
        word: 'GUITARRA',
        hint: 'Instrumento de seis cordas.',
        category: 'Música'
    },
    {
        word: 'ORQUESTRA',
        hint: 'Grande grupo de músicos.',
        category: 'Música'
    },
    {
        word: 'MONTANHA',
        hint: 'Grande elevação natural do terreno.',
        category: 'Natureza'
    },
    {
        word: 'VULCÃO',
        hint: 'Estrutura geológica.',
        category: 'Natureza'
    },
    {
        word: 'MUSEU',
        hint: 'Local onde se expõem obras de arte ou itens históricos.',
        category: 'Locais'
    },
    {
        word: 'RESTAURANTE',
        hint: 'Estabelecimento onde se preparam e servem refeições.',
        category: 'Locais'
    },
    {
        word: 'FUTEBOL',
        hint: 'Esporte extremamente popular.',
        category: 'Esportes'
    },
    {
        word: 'BASQUETE',
        hint: 'Esporte muito famoso nos Estados Unidos.',
        category: 'Esportes'
    },
    {
        word: 'ASTRONOMIA',
        hint: 'Ciência que estuda os corpos celestes.',
        category: 'Ciência'
    },
    {
        word: 'MÉDICO',
        hint: 'Profissional que diagnostica e trata doenças.',
        category: 'Profissões'
    },
    {
        word: 'PROFESSOR',
        hint: 'Profissional responsável por ensinar.',
        category: 'Profissões'
    },
    {
        word: 'TECLADO',
        hint: 'Dispositivo de entrada usado para digitar letras e números.',
        category: 'Tecnologia'
    },
    {
        word: 'PROGRAMAÇÃO',
        hint: 'Processo de escrever instruções para um computador.',
        category: 'Tecnologia'
    },
    {
        word: 'BANANA',
        hint: 'Fruta rica em potássio.',
        category: 'Frutas'
    },
    {
        word: 'LARANJA',
        hint: 'Fruta cítrica.',
        category: 'Frutas'
    },
    {
        word: 'VIKING',
        hint: 'Guerreiros e comerciantes nórdicos da Era Medieval.',
        category: 'História'
    },
    {
        word: 'FARAÓ',
        hint: 'Título dado aos reis de certo país.',
        category: 'História'
    },
    {
        word: 'PIANO',
        hint: 'Instrumento musical de teclas.',
        category: 'Música'
    },
    {
        word: 'SINFONIA',
        hint: 'Composição musical longa para uma orquestra completa.',
        category: 'Música'
    },
    {
        word: 'DESERTO',
        hint: 'Região com pouca chuva e vegetação.',
        category: 'Natureza'
    },
    {
        word: 'FLORESTA',
        hint: 'Grande área coberta por árvores e vegetação densa.',
        category: 'Natureza'
    },
    {
        word: 'HOSPITAL',
        hint: 'Local onde é necessario fazer silêncio.',
        category: 'Locais'
    },
    {
        word: 'AEROPORTO',
        hint: 'Local onde se espera um meio de transporte.',
        category: 'Locais'
    },
    {
        word: 'NATAÇÃO',
        hint: 'Esporte de mover o corpo.',
        category: 'Esportes'
    },
    {
        word: 'TÊNIS',
        hint: 'Esporte jogado com raquetes.',
        category: 'Esportes'
    },
    {
        word: 'BIOLOGIA',
        hint: 'Ciência que estuda os seres vivos.',
        category: 'Ciência'
    },
    {
        word: 'QUÍMICA',
        hint: 'Ciência que estuda a matéria e suas transformações.',
        category: 'Ciência'
    },
    {
        word: 'ENGENHEIRO',
        hint: 'Profissional que projeta e constrói estruturas ou máquinas.',
        category: 'Profissões'
    },
    {
        word: 'COZINHEIRO',
        hint: 'Um profissional.',
        category: 'Profissões'
    },
    {
        word: 'LEÃO',
        hint: 'Grande felino.',
        category: 'Animais'
    },
    {
        word: 'ELEFANTE',
        hint: 'Maior mamífero terrestre.',
        category: 'Animais'
    },
    {
        word: 'BRASIL',
        hint: 'Maior país da América do Sul.',
        category: 'Países'
    },
    {
        word: 'JAPÃO',
        hint: 'País insular no leste da Ásia.',
        category: 'Países'
    },
    {
        word: 'CORAÇÃO',
        hint: 'Órgão que bombeia sangue pelo corpo.',
        category: 'Corpo Humano'
    },
    {
        word: 'CÉREBRO',
        hint: 'Órgão principal do sistema nervoso.',
        category: 'Corpo Humano'
    }
];

function normalizeLetter(str) {
    if (!str) return '';
    return str.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}


document.addEventListener('DOMContentLoaded', () => {
    const jogoPanel = document.querySelector('.jogo');
    const letrasContainer = document.querySelector('.letras');
    const hintTitle = document.querySelector('.dica-titulo');
    const hintText = document.querySelector('.dica-texto');
    const input = jogoPanel?.querySelector('input');
    const button = jogoPanel?.querySelector('button');

    if (!jogoPanel || !letrasContainer || !input || !button) {
        console.warn('Elementos do jogo não encontrados.');
        return;
    }

    const selectedWord = WORD_BANK[Math.floor(Math.random() * WORD_BANK.length)];
    
    const originalWord = selectedWord.word.toUpperCase(); 
    const normalizedWord = normalizeLetter(originalWord); 
    
    const originalWordLetters = originalWord.split(''); 
    const normalizedWordLetters = normalizedWord.split(''); 

    letrasContainer.innerHTML = '';
    originalWordLetters.forEach(() => {
        const box = document.createElement('div');
        box.className = 'letra';
        letrasContainer.appendChild(box);
    });

    const letterBoxes = Array.from(letrasContainer.querySelectorAll('.letra'));
    if (!letterBoxes.length) {
        console.warn('Não foi possível criar as caixas de letras.');
        return;
    }

    if (hintTitle) {
        hintTitle.textContent = selectedWord.category || 'Dica';
    }

    if (hintText) {
        hintText.textContent = selectedWord.hint;
    }

    letterBoxes.forEach((box, index) => {
        const originalChar = originalWordLetters[index];
        const normalizedChar = normalizedWordLetters[index];
        
        box.dataset.letter = originalChar;     
        box.dataset.normalized = normalizedChar; 
        box.textContent = '';
    });

    const targetWord = normalizedWord; 
    const uniqueLetters = new Set(normalizedWordLetters); 

    const correctLetters = new Set(); 
    const wrongLetters = new Set();
    const maxAttempts = 7;

    let attempts = 0;
    let gameOver = false;
    let askedFinalGuess = false;

    const finalGuessWrapper = document.createElement('div');
    finalGuessWrapper.className = 'final-guess is-hidden';

    const finalGuessPrompt = document.createElement('p');
    finalGuessPrompt.textContent = 'Acabaram as tentativas! Qual é a palavra?';

    const finalGuessInput = document.createElement('input');
    finalGuessInput.type = 'text';
    finalGuessInput.placeholder = 'Digite a palavra completa';
    finalGuessInput.disabled = true;

    const finalGuessButton = document.createElement('button');
    finalGuessButton.type = 'button';
    finalGuessButton.textContent = 'Responder';
    finalGuessButton.disabled = true;

    finalGuessWrapper.append(finalGuessPrompt, finalGuessInput, finalGuessButton);
    jogoPanel.appendChild(finalGuessWrapper);

    const finalGuessControls = {
        wrapper: finalGuessWrapper,
        input: finalGuessInput,
        button: finalGuessButton,
    };

    const statusMessage = document.createElement('p');
    statusMessage.className = 'status-message';
    jogoPanel.appendChild(statusMessage);

    const letrasTentadasWrapper = document.createElement('div');
    letrasTentadasWrapper.className = 'letras-tentadas-wrapper';
    
    const letrasTentadasTitulo = document.createElement('p');
    letrasTentadasTitulo.textContent = 'Letras Tentadas:';
    
    const letrasTentadasDisplay = document.createElement('p'); 
    letrasTentadasDisplay.className = 'letras-tentadas-display'; 
    letrasTentadasDisplay.textContent = ''; 
    
    letrasTentadasWrapper.append(letrasTentadasTitulo, letrasTentadasDisplay);
    jogoPanel.appendChild(letrasTentadasWrapper);

    const restartButton = document.createElement('button');
    restartButton.textContent = 'Jogar Novamente';
    restartButton.className = 'restart-button'; 
    restartButton.classList.add('is-hidden');   
    restartButton.addEventListener('click', () => {
        location.reload(); 
    });
    jogoPanel.appendChild(restartButton); 

    function updateLetrasTentadas() {
        const todasLetras = [...correctLetters, ...wrongLetters];
        
        if (todasLetras.length === 0) {
            letrasTentadasDisplay.textContent = 'Nenhuma';
            return;
        }
        
        const textoLetras = todasLetras.sort().join(', ');
        letrasTentadasDisplay.textContent = textoLetras;
    }

    function updateBoard(reveal = false) {
        letterBoxes.forEach((box) => {
            const originalLetter = box.dataset.letter;   
            const normalizedLetter = box.dataset.normalized; 
            
            box.textContent = reveal || correctLetters.has(normalizedLetter) ? originalLetter : '';
        });
    }

    function updateStatus(message) {
        const remaining = Math.max(0, maxAttempts - attempts);
        statusMessage.textContent = `${message} Tentativas restantes: ${remaining}.`;
    }

    function endGame(message) {
        gameOver = true;
        input.disabled = true;
        button.disabled = true;

        input.classList.add('is-hidden');
        button.classList.add('is-hidden');

        if (finalGuessControls) {
            finalGuessControls.input.disabled = true;
            finalGuessControls.button.disabled = true;
        }
        updateStatus(message);
        restartButton.classList.remove('is-hidden');
    }

    function askForFinalGuess() {
        if (askedFinalGuess) return;
        askedFinalGuess = true;
        gameOver = true;
        input.disabled = true;
        button.disabled = true;

        input.classList.add('is-hidden');
        button.classList.add('is-hidden');

        finalGuessControls.wrapper.classList.remove('is-hidden');
        finalGuessControls.input.disabled = false;
        finalGuessControls.button.disabled = false;
        finalGuessControls.input.value = '';
        finalGuessControls.input.focus();

        updateStatus('Tentativas esgotadas! Tente adivinhar a palavra completa.');
    }

    function handleVictory() {
        updateBoard(true);
        endGame('Excelente! Você descobriu todas as letras.');
    }

    function handleFinalGuessSubmission() {
        if (!askedFinalGuess || (gameOver && finalGuessControls.input.disabled)) return;

        const guessValue = finalGuessControls.input.value.trim().toUpperCase();
        const normalizedGuessValue = normalizeLetter(guessValue); 

        if (!guessValue) {
            updateStatus('Digite seu palpite final para a palavra.');
            return;
        }

        updateBoard(true);

        if (normalizedGuessValue === targetWord) { 
            endGame('Parabéns! Você acertou a palavra final.');
        } else {
            endGame(`Não foi dessa vez. A palavra correta era ${originalWord}.`);
        }
    }

    function useAttempt() {
        attempts += 1;
        return attempts >= maxAttempts;
    }

    function handleGuess() {
        if (gameOver) return;

        const rawValue = input.value.trim().toUpperCase();
        input.value = '';

        if (!rawValue) {
            updateStatus('Digite uma letra para tentar.');
            return;
        }

        if (rawValue.length !== 1 || !/^[A-ZÇÁÉÍÓÚÂÊÎÔÛÃÕ]$/.test(rawValue)) {
            updateStatus('Digite apenas UMA letra válida (A-Z, Ç, Ã, É...).');
            return;
        }
        
        const normalizedGuess = normalizeLetter(rawValue); 

        if (correctLetters.has(normalizedGuess)) {
            updateStatus(`Você já acertou a letra ${normalizedGuess}.`);
            return;
        }

        if (wrongLetters.has(normalizedGuess)) {
            updateStatus(`Você já tentou a letra ${normalizedGuess}.`);
            return;
        }

        let limitReached = false;

        if (targetWord.includes(normalizedGuess)) {
            correctLetters.add(normalizedGuess); 
            updateBoard();

            const allFound = Array.from(uniqueLetters).every((letter) => correctLetters.has(letter));
            
            if (allFound) {
                handleVictory();
                return;
            }

            updateStatus(`Boa! A letra ${normalizedGuess} está na palavra.`);
        } else {
            wrongLetters.add(normalizedGuess);
            limitReached = useAttempt(); 
            updateStatus(`A letra ${normalizedGuess} não está na palavra.`);
        }
        
        updateLetrasTentadas();

        if (!gameOver && limitReached) {
            updateStatus(`Você atingiu ${maxAttempts} tentativas.`);
            askForFinalGuess();
        }
    }

    button.addEventListener('click', handleGuess);
    input.addEventListener('keydown', (event) => {
        if (event.key === 'Enter') {
            event.preventDefault();
            handleGuess();
        }
    });

    finalGuessControls.button.addEventListener('click', handleFinalGuessSubmission);
    finalGuessControls.input.addEventListener('keydown', (event) => {
        if (event.key === 'Enter') {
            event.preventDefault();
            handleFinalGuessSubmission();
        }
    });

    updateBoard();
    updateStatus('Você tem 7 tentativas para errar.');
});