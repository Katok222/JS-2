class KeysoloGame {
    constructor() {
        this.phrases = ['bob', 'cat', 'dog', 'apple', 'house', 'tree', 'book', 'pen', 'sun', 'moon'];
        this.currentPhrase = '';
        this.currentInput = '';
        this.correct = 0;
        this.incorrect = 0;
        this.phraseElement = document.getElementById('phrase');
        this.correctElement = document.getElementById('correct');
        this.incorrectElement = document.getElementById('incorrect');
        this.init();
    }

    init() {
        this.showNewPhrase();
        this.registerEvents();
    }

    showNewPhrase() {
        this.currentPhrase = this.phrases[Math.floor(Math.random() * this.phrases.length)];
        this.currentInput = '';
        this.updatePhraseDisplay();
    }

    updatePhraseDisplay() {
        let displayText = '';
        for (let i = 0; i < this.currentPhrase.length; i++) {
            const char = this.currentPhrase[i];
            if (i < this.currentInput.length && this.currentInput[i] === char) {
                displayText += `<span class="correct-symbol">${char}</span>`;
            } else {
                displayText += char;
            }
        }
        this.phraseElement.innerHTML = displayText;
    }

    registerEvents() {
        document.addEventListener('keydown', (event) => {
            const pressedKey = event.key.toLowerCase();

            if (/^[a-z]$/.test(pressedKey)) {
                this.currentInput += pressedKey;
                this.updatePhraseDisplay();

                if (this.currentInput === this.currentPhrase) {
                    this.correct++;
                    this.correctElement.textContent = this.correct;
                    if (this.correct === 10) {
                        alert('Победа! Вы выиграли!');
                        this.resetGame();
                    } else {
                        setTimeout(() => this.showNewPhrase(), 500);
                    }
                } else if (!this.currentPhrase.startsWith(this.currentInput)) {
                    this.incorrect++;
                    this.incorrectElement.textContent = this.incorrect;
                    if (this.incorrect === 3) {
                        alert('Поражение! Вы проиграли.');
                        this.resetGame();
                    } else {
                        setTimeout(() => this.showNewPhrase(), 500);
                    }
                }
            } else if (event.key === 'Backspace') {
                if (this.currentInput.length > 0) {
                    this.currentInput = this.currentInput.slice(0, -1);
                    this.updatePhraseDisplay();
                }
            }
        });
    }

    resetGame() {
        this.correct = 0;
        this.incorrect = 0;
        this.correctElement.textContent = this.correct;
        this.incorrectElement.textContent = this.incorrect;
        this.showNewPhrase();
    }
}

new KeysoloGame();
