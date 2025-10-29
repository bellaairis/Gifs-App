import { Component, input } from '@angular/core';

@Component({
  selector: 'gifs-list-item',
  imports: [],
  templateUrl: './gifs-list-item.component.html',
})
export class GifsListItemComponent {

//los item vana  recibir las imagenes, recordar que se convierte a string 
//para que el input lo pueda recibir (esto es una señal)
imageUrl=input.required<string>()

 }
