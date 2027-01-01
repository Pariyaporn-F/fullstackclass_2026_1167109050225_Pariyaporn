import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-result-popup',
  templateUrl: './result-popup.html',
  styleUrl: './result-popup.css'
})
export class ResultPopup {
  @Input() items: string[] = [];
  @Output() close = new EventEmitter<void>();
}
