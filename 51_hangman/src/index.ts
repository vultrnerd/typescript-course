import * as readline from 'readline';

interface Word {
  value: string;
  hint: string;
}

class HangmanGame {
  private words: Word[];
  private currentWord: Word | null;
  private guessedLetters: string[];
  private attemptsLeft: number;
  private maxAttempts: number;
  private rl: readline.Interface;

  constructor() {
    this.words = [
      { value: 'typescript', hint: 'A programming language' },
      { value: 'javascript', hint: 'A scripting language' },
      { value: 'programming', hint: 'The process of writing code' }
    ];
    this.currentWord = null;
    this.guessedLetters = [];
    this.maxAttempts = 6;
    this.attemptsLeft = this.maxAttempts;
    this.rl = readline.createInterface({
      input: process.stdin,
      output: process.stdout
    });
    this.selectRandomWord();
  }

  private selectRandomWord(): void {
    const randomIndex = Math.floor(Math.random() * this.words.length);
    this.currentWord = this.words[randomIndex];
  }

  private displayWord(): void {
    if (!this.currentWord) return;

    let display = '';
    for (let letter of this.currentWord.value) {
      if (this.guessedLetters.includes(letter)) {
        display += letter + ' ';
      } else {
        display += '_ ';
      }
    }
    console.log(display.trim());
  }

  private displayHangman(): void {
    const stages = [
      '  +---+\n  |   |\n      |\n      |\n      |\n      |\n=========',
      '  +---+\n  |   |\n  O   |\n      |\n      |\n      |\n=========',
      '  +---+\n  |   |\n  O   |\n  |   |\n      |\n      |\n=========',
      '  +---+\n  |   |\n  O   |\n /|   |\n      |\n      |\n=========',
      '  +---+\n  |   |\n  O   |\n /|\  |\n /    |\n      |\n=========',
      '  +---+\n  |   |\n  O   |\n /|\  |\n / \  |\n      |\n========='
    ];
    console.log(stages[this.maxAttempts - this.attemptsLeft]);
  }

  private isWordGuessed(): boolean {
      return this.currentWord ? this.currentWord.value.split('').every(letter => this.guessedLetters.includes(letter)) : false;
  }

  public async play(): Promise<void> {
    try {
      while (this.attemptsLeft > 0 && !this.isWordGuessed()) {
        console.log(`\nWord: ${this.currentWord?.hint}`);
        this.displayWord();
        this.displayHangman();

        const guess = await this.getUserInput('Enter a letter: ');
        if (!guess || guess.length !== 1 || !/^[a-z]$/.test(guess)) {
          console.log('Invalid input. Please enter a single letter.');
          continue;
        }

        if (this.guessedLetters.includes(guess)) {
          console.log('You already guessed that letter.');
          continue;
        }

        this.guessedLetters.push(guess);

        if (!this.currentWord?.value.includes(guess)) {
          this.attemptsLeft--;
          console.log(`Wrong guess! ${this.attemptsLeft} attempts left.`);
        }
      }

      if (this.isWordGuessed()) {
        console.log('\nCongratulations! You guessed the word:');
        console.log(this.currentWord?.value);
      } else {
        console.log('\nGame over! You ran out of attempts.');
        console.log(`The word was: ${this.currentWord?.value}`);
      }
    } finally {
      this.rl.close();
    }
  }

  private getUserInput(query: string): Promise<string> {
    return new Promise((resolve) => {
      this.rl.question(query, (answer) => resolve(answer.toLowerCase()));
    });
  }
}

const hangmanGame = new HangmanGame();
hangmanGame.play().catch((err) => {
  console.error('Error:', err);
});