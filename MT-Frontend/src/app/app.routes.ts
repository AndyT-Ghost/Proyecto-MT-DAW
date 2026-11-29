import { Routes } from '@angular/router';
import { ListaCursos } from './pages/lista-cursos/lista-cursos';
import { Materias } from './pages/materias/materias';
import { Usuario } from './pages/usuario/usuario';

export const routes: Routes = [
    {path:'', component:ListaCursos},
    {path:'materias', component:Materias},
    {path:'usuario', component:Usuario}
];
