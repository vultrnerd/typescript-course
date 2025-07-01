import * as readlineSync from 'readline-sync';

interface Player {
  name: string;
  symbol: string;
}

class Game {
  private board: string[][];
  private currentPlayer: Player;
  private players: Player[];
  private winner: string | null;

  constructor() {
    this.board = [
      ['', '', ''],
      ['', '', ''],
      ['', '', '']
    ];
    this.players = [
      { name: 'Player 1', symbol: 'X' },
      { name: 'Player 2', symbol: 'O' }
    ];
    this.currentPlayer = this.players[0];
    this.winner = null;
  }

  private printBoard(): void {
    console.log('\n');
    for (let row of this.board) {
      console.log(row.join(' | '));
      console.log('---------');
    }
    console.log('\n');
  }

  private checkWinner(): string | null {
    // Check rows, columns, and diagonals for a winner
    for (let i = 0; i < 3; i++) {
      if (this.board[i][0] && this.board[i][0] === this.board[i][1] && this.board[i][0] === this.board[i][2]) {
        return this.board[i][0];
      }
      if (this.board[0][i] && this.board[0][i] === this.board[1][i] && this.board[0][i] === this.board[2][i]) {
        return this.board[0][i];
      }
    }
    if (this.board[0][0] && this.board[0][0] === this.board[1][1] && this.board[0][0] === this.board[2][2]) {
      return this.board[0][0];
    }
    if (this.board[0][2] && this.board[0][2] === this.board[1][1] && this.board[0][2] === this.board[2][0]) {
      return this.board[0][2];
    }
    return null;
  }

  private isBoardFull(): boolean {
    return this.board.flat().every(cell => cell !== '');
  }

  private switchPlayer(): void {
    this.currentPlayer = this.currentPlayer === this.players[0] ? this.players[1] : this.players[0];
  }

  public play(): void {
    while (true) {
      this.printBoard();
      const row = parseInt(readlineSync.question(`Enter row (0, 1, or 2) for ${this.currentPlayer.name}: `) || '0');
      const col = parseInt(readlineSync.question(`Enter column (0, 1, or 2) for ${this.currentPlayer.name}: `) || '0');

      if (isNaN(row) || isNaN(col) || row < 0 || row > 2 || col < 0 || col > 2 || this.board[row][col] !== '') {
        console.log('Invalid move. Try again.');
        continue;
      }

      this.board[row][col] = this.currentPlayer.symbol;
      this.winner = this.checkWinner();

      if (this.winner) {
        this.printBoard();
        console.log(`${this.winner} wins!`);
        break;
      }

      if (this.isBoardFull()) {
        this.printBoard();
        console.log('It\'s a draw!');
        break;
      }

      this.switchPlayer();
    }
  }
}

const game = new Game();
game.play();