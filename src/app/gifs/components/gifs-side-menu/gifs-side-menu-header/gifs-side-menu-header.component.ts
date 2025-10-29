import { ChangeDetectionStrategy, Component } from '@angular/core';
import { environment } from '@environments/environment';


@Component({
  selector: 'gifs-side-menu-header',
  imports: [],
  templateUrl: './gifs-side-menu-header.component.html',

})
export class GifsSideMenuHeaderComponent { 

  //LLamo el enviroments que cree, y lo importe arriba, creo la referencia con envs para
  //poder llamarlo al html de menu-heard
  envs=environment;

}
