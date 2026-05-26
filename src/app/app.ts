import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import {Pacientes} from './pages/pacientes/pacientes'
import {Doctores} from './pages/doctores/doctores'


@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Pacientes, Doctores],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title ='HOSPITAL';
  Imagenlogo = 'https://img.freepik.com/free-vector/bird-colorful-gradient-design-vector_343694-2506.jpg';
}
