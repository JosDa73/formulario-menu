import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ComponentExplicacion } from './components/component-explicacion/component-explicacion';
import { SlicePipe, CommonModule } from '@angular/common'; // 👈 Asegúrate de importar CommonModule
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    RouterOutlet,
    ComponentExplicacion,
    SlicePipe,
    FormsModule,
    CommonModule // 👈 Esto habilita *ngFor, *ngIf, etc.
  ],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('Hello, product');

  productos = [
    {
      nombre: 'Pizza',
      descripcion: 'Deliciosa base artesanal horneada al punto, cubierta con salsa de tomate natural, queso fundido y los mejores ingredientes frescos. Una mezcla irresistible de sabor y textura en cada porción.',
      categoria: 'Comida rápida',
      imagenUrl: 'https://www.cocinadelirante.com/800x600/filters:format(webp):quality(75)/sites/default/files/images/2023/08/receta-de-pizza-sin-horno.jpg',
      fechaInicio: '',
      fechaFin: '',
      precio: 20000,
      unidades: 0,
      disponible: true
    },
    {
      nombre: 'Desayuno Americano',
      descripcion: 'Un clásico y completo desayuno que combina sabor y energía: huevos al gusto, tocineta crujiente, pan tostado o pancakes, mantequilla, mermelada y una bebida caliente o jugo natural. Ideal para comenzar el día con fuerza y buen sabor.',
      categoria: 'Comida rápida',
      imagenUrl: 'https://comedera.com/wp-content/uploads/sites/9/2022/12/Desayono-americano-shutterstock_2120331371.jpg',
      fechaInicio: '',
      fechaFin: '',
      precio: 20000,
      unidades: 0,
      disponible: true
    },
    {
      nombre: 'Hamburguesa',
      descripcion: 'Jugosa carne a la parrilla servida en pan suave y dorado, acompañada de queso fundido, vegetales frescos y salsas que realzan su sabor. Una combinación clásica que nunca falla y encanta a todos.',
      categoria: 'Comida rápida',
      imagenUrl: 'https://images.pexels.com/photos/1108117/pexels-photo-1108117.jpeg',
      fechaInicio: '',
      fechaFin: '',
      precio: 15000,
      unidades: 0,
      disponible: true
    }
  ];

  formModel = {
    nombre: '',
    descripcion: '',
    categoria: '',
    imagenUrl: '',
    fechaInicio: '',
    fechaFin: '',
    precio: 0,
    unidades: 0,
    disponible: false
  };

  onSubmit() {
    this.productos.push({ ...this.formModel });
    this.formModel = {
      nombre: '',
      descripcion: '',
      categoria: '',
      imagenUrl: '',
      fechaInicio: '',
      fechaFin: '',
      precio: 0,
      unidades: 0,
      disponible: false
    };
  }
}