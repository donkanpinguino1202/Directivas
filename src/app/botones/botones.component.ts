import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-botones',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './botones.component.html',
  styleUrl: './botones.component.scss'
})
export class BotonesComponent {

  @Input() textoBoton = '';
  @Input() cargando = false;

  @Output() botonPresionado = new EventEmitter<void>();

  accion(){
    if(!this.cargando){
      this.botonPresionado.emit();
    }
  }
}