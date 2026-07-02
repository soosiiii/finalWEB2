import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-contacto',
  imports: [FormsModule],
  templateUrl: './contacto.html',
  styleUrl: './contacto.css'
})

export class Contacto {
  nombre = "";
  correo = "";
  telefono = "";
  mensaje = "";
  enviar(){
    if(this.nombre.trim()==="" || this.correo.trim()===""){
      alert("Debe completar el nombre y el correo.");
      return;
    }
    alert("¡Gracias por comunicarte con BRU! Te responderemos a la brevedad. 🍪");
    this.nombre = "";
    this.correo = "";
    this.telefono = "";
    this.mensaje = "";
  }
}