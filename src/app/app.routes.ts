import { Routes } from '@angular/router';

export const routes: Routes = [

    {
    path: 'dashboard',
    loadComponent: () => import('./gifs/pages/dashboard-page/dashboard-page.component'),
    
    //definimos una ruta fija para que todo el contenido del dashboard se muestre dentro
    //  en el lugar que queremos de la pantalla
    children:[
         {
     path:'trending',
     loadComponent: ()=> import('./gifs/pages/trending-page/trending-page.component')

    },
    {
     path:'search',
     loadComponent: ()=> import('./gifs/pages/search-page/search-page.component')

    },
     { //para mandar arguymento dinamico uso, :query, para poder cambiar la url
        //pantalla segun la busqueda
     path:'history/:query',
     loadComponent: ()=> import('./gifs/pages/gif-history/gif-history.component')

    },
    
    ]},
   

    {
        path:'**',
        redirectTo:'dashboard',
    },
];
