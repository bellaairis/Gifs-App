import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive } from "@angular/router";
import { gifServices } from 'src/app/gifs/services/gifs.services';

interface MenuOptions{
  icon:string;
  label:string;
  route:string;
  sublabel:string;
}

@Component({
  selector: 'gifs-side-menu-options', 
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './gifs-side-menu-options.component.html',
  
})
export class GifsSideMenuOptionsComponent {
  //injcto la clase para poder traerme la informacion que voy a 
  //mostrar en este apartado que en este caso en el historial search
gifServices=inject(gifServices)

menuOptions:MenuOptions[] =[
{
icon:'fa-solid fa-chart-line',
label:'trending',
sublabel:'Gifs Populares',
route:'/dashboard/trending'
},

{
icon:'fa-solid fa-chart-line',
label:'buscador',
sublabel:'Buscar Gifs',
route:'/dashboard/search'
}
];

}
