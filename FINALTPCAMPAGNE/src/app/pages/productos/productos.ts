import { Component } from '@angular/core';
import { Producto } from '../../models/productos/productos';
import { ProductoCard } from '../../components/producto-card/producto-card';

@Component({
  selector: 'app-productos',
  imports: [ProductoCard],
  templateUrl: './productos.html',
  styleUrl: './productos.css'
})

export class Productos {
  productos: Producto[] = [

    {
      id:1,
      nombre:'Brownie Clásico',
      descripcion:'Chocolate intenso y nueces.',
      precio:2500,
      imagen:'/brownie.jpeg'
    },

    {
      id:2,
      nombre:'Brownie Oreo',
      descripcion:'Con trozos de Oreo.',
      precio:2800,
      imagen:'/brownie oreo.jpeg'
    },

    {
      id:3,
      nombre:'Brownie Nutella',
      descripcion:'Relleno de Nutella.',
      precio:3000,
      imagen:'/brownie nutella.jpeg'
    },

    {
      id:4,
      nombre:'Cookie Clásica',
      descripcion:'Con chips de chocolate.',
      precio:1800,
      imagen:'/cookie.jpeg'
    },

    {
      id:5,
      nombre:'Cookie Chocolate',
      descripcion:'Chocolate extra intenso.',
      precio:2000,
      imagen:'/cookie choco.jpeg'
    },

    {
      id:6,
      nombre:'Cookie Red Velvet',
      descripcion:'Red Velvet con chocolate blanco.',
      precio:2200,
      imagen:'/cookie red.jpeg'
    }
  ];
  onAgregar(producto:Producto){
    alert(producto.nombre + " agregado al carrito.");
  }
}