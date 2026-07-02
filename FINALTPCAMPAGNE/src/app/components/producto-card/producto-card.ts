import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Producto } from '../../models/productos/productos';

@Component({
  selector: 'app-producto-card',
  imports: [CommonModule],
  templateUrl: './producto-card.html',
  styleUrl: './producto-card.css'
})

export class ProductoCard {
  @Input()
  producto!: Producto;
  @Output()
  agregarAlCarrito = new EventEmitter<Producto>();
  agregar() {
    this.agregarAlCarrito.emit(this.producto);
  }
}