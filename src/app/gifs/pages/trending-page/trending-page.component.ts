import { Component, computed, inject, signal } from '@angular/core';
import { GifsListComponent } from "../../components/gifs-list/gifs-list.component";
import { gifServices } from '../../services/gifs.services';

@Component({
  selector: 'app-trending-page',
  imports: [GifsListComponent],
  templateUrl: './trending-page.component.html',
})
export default class TrendingPageComponent {

  //importamos el servicio que creamos de la API
  gifService=inject(gifServices);
 }
