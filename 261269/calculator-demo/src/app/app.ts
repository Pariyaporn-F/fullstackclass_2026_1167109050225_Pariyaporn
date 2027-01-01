import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ResultPopup } from './result-popup/result-popup';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule, ResultPopup],

  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  num1: number | null = null;
  operator = '+';
  num2: number | null = null;
  history: string[] = [];
  showPopup = false;

  onOperatorChange(event: Event) {
    const select = event.target as HTMLSelectElement;
    this.operator = select.value;
  }

  calculate() {
    if (this.num1 === null || this.num2 === null) return;

    const a = Number(this.num1);
    const b = Number(this.num2);
    let result: number | string;

    switch (this.operator) {
      case '+':
        result = a + b;
        break;
      case '-':
        result = a - b;
        break;
      case '*':
        result = a * b;
        break;
      case '/':
        result = b !== 0 ? a / b : 'หารด้วย 0 ไม่ได้';
        break;
      default:
        result = 'Invalid';
    }

    this.history = [...this.history, `${a} ${this.operator} ${b} = ${result}`];
    this.showPopup = true;
  }
}
