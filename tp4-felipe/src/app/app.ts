import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterOutlet } from '@angular/router';

interface Producto{
  precio : number;
  nombre : string;
  id : number;
}

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {

  productos:Producto[]=[
    {precio:3000, nombre:"Rasta trico", id:1},
    {precio:1000, nombre:"Lenguetazo", id:2},
    {precio:1500, nombre:"Gomitas", id:3},
    {precio:2000, nombre:"Coca en lata", id:4},
  ]

  usuarioLogeado : boolean=false;

  IniciarSesion():void{
    this.usuarioLogeado = !this.usuarioLogeado
  }

  CerrarSesion():void{
    this.usuarioLogeado = !this.usuarioLogeado
  }
  
  busqueda: string = "";

  get peliculasFiltradas() {
 if (!this.busqueda.trim())
 return this.productos;
 return this.productos.filter(p =>
 p.nombre.toLowerCase()
 .includes(
 this.busqueda.toLowerCase()
 )
 );
}

  
}
