import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface user{
  id: number,
  nombre: string,
  correo: string,
  descripcion: string,
  activo: boolean
}

@Component({
  selector: 'app-usuario',
  imports: [CommonModule],
  templateUrl: './usuario.html',
  styleUrl: './usuario.css',
})

export class Usuario {
    
  usuario1: user = {
    id: 1111,
    nombre: "Andy Zurita",
    correo: "andyz@gmail.com",
    descripcion: "Estudiante de la carerra de software",
    activo: true
  }

  cambiarEstado(){
    this.usuario1.activo = !this.usuario1.activo;
  }
}
