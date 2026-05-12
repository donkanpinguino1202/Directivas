import { Component } from '@angular/core';
import { BotonesComponent } from './botones/botones.component';
import { PantallaComponent } from './pantalla/pantalla.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [BotonesComponent, PantallaComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {

  estado = 'Pendiente';
  items: string[] = [];
  cargando = false;

  get textoBoton(): string {
    return this.items.length > 0 ? 'Borrar' : 'Cargar';
  }

  manejarBoton() {

    if (this.items.length > 0) {
      this.items = [];
      this.estado = 'Pendiente';
      this.cargando = false;
      return;
    }

    this.estado = 'Cargando...';
    this.cargando = true;

    setTimeout(() => {
      this.items = ['Angular', 'TypeScript', 'Java'];
      this.estado = 'Listo';
      this.cargando = false;
    }, 2000);

  }
}