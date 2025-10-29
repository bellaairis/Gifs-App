import {Component, inject, signal } from '@angular/core';
import { GifsListComponent } from '../../components/gifs-list/gifs-list.component';
import { gifServices } from '../../services/gifs.services';
import { Gif } from '../../interface/gif.interface';

@Component({
  selector: 'app-search-page',
  imports: [GifsListComponent],
  templateUrl: './search-page.component.html',
 
})
export default class SearchPageComponent {

  gifService=inject(gifServices)
  gifs=signal<Gif[]>([])

  //Creo el metodo click que viene siendo el evento de busqueda

  onSearch(query:string){
    this.gifService.searchGifs(query).subscribe(resp=>{
      this.gifs.set(resp)
    });
  }
 }
