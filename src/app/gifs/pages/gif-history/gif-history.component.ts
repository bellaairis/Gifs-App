import { Component, computed, inject } from '@angular/core';
import { toSignal } from'@angular/core/rxjs-interop';
import { ActivatedRoute } from '@angular/router';
import { map } from 'rxjs';
import { gifServices } from '../../services/gifs.services';
import { GifsListComponent } from "../../components/gifs-list/gifs-list.component";


@Component({
  selector: 'gif-history',
  imports: [GifsListComponent],
  templateUrl: './gif-history.component.html',
})
export default class GifHistoryComponent { 

  gifServices=inject(gifServices)
 
  query=toSignal(
    inject(ActivatedRoute).params.pipe(
      map((params)=> params['query']))
  );  

  gifsByKey=computed(()=> this.gifServices.getHistoryGifs(this.query()));

}
