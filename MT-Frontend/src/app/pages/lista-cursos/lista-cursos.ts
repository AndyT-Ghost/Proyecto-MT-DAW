import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface curso{
  id: number,
  nombre: string,
  materias: materia[],
  estado: boolean
}

class materia{
  public id: number;
  public nombre: string;
  public estado: boolean;

  constructor(id: number, nombre:string, estado: boolean){
    this.id = id;
    this.nombre = nombre;
    this.estado = estado;
  }
}

@Component({
  selector: 'app-lista-cursos',
  imports: [CommonModule],
  templateUrl: './lista-cursos.html',
  styleUrl: './lista-cursos.css',
})

export class ListaCursos {  

  cursos: curso[] = [
    {
      id: 1, 
      nombre: 'SOFTWARE', 
      materias: [
        new materia(1, 'DAW', true),
        new materia(1, 'POO', true),
        new materia(1, 'POE', true),
      ],
      estado: true
    },
    {
      id: 2, 
      nombre: 'SOFTWARE 2', 
      materias: [
        new materia(1, 'Contabilidad', true),
        new materia(1, 'Proceso de Software', false),
        new materia(1, 'Algoritmos', true),
      ],
      estado: true
    },
    {
      id: 1, 
      nombre: 'SOFTWARE 3', 
      materias: [
        new materia(1, 'DAW', true),
        new materia(1, 'POO', true),
        new materia(1, 'POE', true),
      ],
      estado: true
    },
    {
      id: 2, 
      nombre: 'SOFTWARE 4', 
      materias: [
        new materia(1, 'Contabilidad', true),
        new materia(1, 'Proceso de Software', false),
        new materia(1, 'Algoritmos', true),
      ],
      estado: true
    },
    {
      id: 1, 
      nombre: 'SOFTWARE 5', 
      materias: [
        new materia(1, 'DAW', true),
        new materia(1, 'POO', true),
        new materia(1, 'POE', true),
      ],
      estado: true
    },
    {
      id: 2, 
      nombre: 'SOFTWARE 6', 
      materias: [
        new materia(1, 'Contabilidad', true),
        new materia(1, 'Proceso de Software', false),
        new materia(1, 'Algoritmos', true),
      ],
      estado: true
    },
    {
      id: 1, 
      nombre: 'SOFTWARE 7', 
      materias: [
        new materia(1, 'DAW', true),
        new materia(1, 'POO', true),
        new materia(1, 'POE', true),
      ],
      estado: true
    },
    {
      id: 2, 
      nombre: 'SOFTWARE 8', 
      materias: [
        new materia(1, 'Contabilidad', true),
        new materia(1, 'Proceso de Software', false),
        new materia(1, 'Algoritmos', true),
      ],
      estado: false
    },
    {
      id: 2, 
      nombre: 'SOFTWARE 9', 
      materias: [
        new materia(1, 'Contabilidad', true),
        new materia(1, 'Proceso de Software', false),
        new materia(1, 'Algoritmos', true),
      ],
      estado: false
    },
    {
      id: 2, 
      nombre: 'SOFTWARE 10', 
      materias: [
        new materia(1, 'Contabilidad', true),
        new materia(1, 'Proceso de Software', false),
        new materia(1, 'Algoritmos', true),
      ],
      estado: false
    }
  ]

  cambiarEstado(curso: curso){
    curso.estado = !curso.estado;
  }

}
