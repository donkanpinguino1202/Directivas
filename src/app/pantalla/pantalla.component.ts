import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-pantalla',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './pantalla.component.html',
  styleUrl: './pantalla.component.scss'
})
export class PantallaComponent {

  @Input() estado = '';
  @Input() items: string[] = [];
  @Input() cargando = false;

}