import { Component} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface materia{
  id: number,
  nombre: string,
  nivel: number
}

@Component({
  selector: 'app-materias',
  imports: [CommonModule, FormsModule],
  standalone: true,
  templateUrl: './materias.html',
  styleUrl: './materias.css',
})

export class Materias {  
  nombreModal: string = "";
  valorModal: number = 0;

  materias: materia[] = [
    {id: 1, nombre: 'Logica de Programación', nivel: 1},
    {id: 1, nombre: 'Logica de Programación', nivel: 1},
    {id: 1, nombre: 'Logica de Programación', nivel: 1},
    {id: 1, nombre: 'Logica de Programación', nivel: 2},
    {id: 1, nombre: 'Logica de Programación', nivel: 2},
    {id: 1, nombre: 'Logica de Programación', nivel: 2},
    {id: 1, nombre: 'Logica de Programación', nivel: 3},
    {id: 1, nombre: 'Logica de Programación', nivel: 3},
    {id: 1, nombre: 'Logica de Programación', nivel: 3}
  ]

  pasarValor(valor: number){
    this.valorModal = valor;
  }

  limpiarValor(){
    setTimeout(() => {
      this.nombreModal = '';
      this.valorModal = 0;
    }, 100);    
  }

  guardarCurso(){
    if(this.nombreModal.trim() === '' || this.valorModal === 0){
      alert('Completa todos los campos');
      return;
    }
    const nuevaMateria = {
      id: Date.now(),
      nombre: this.nombreModal,
      nivel: this.valorModal
    };    
    this.materias = [...this.materias, nuevaMateria];  
    const elemento = document.getElementById('modalAddMateria');
    const bootstrapGlobal = (window as any).bootstrap;

    if (elemento && bootstrapGlobal) {
      bootstrapGlobal.Modal.getOrCreateInstance(elemento).hide();
      this.limpiarValor();
    }
  }
}
