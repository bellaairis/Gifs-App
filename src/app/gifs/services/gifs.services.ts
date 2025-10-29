import { HttpClient } from "@angular/common/http";
import { computed, inject, Injectable, signal, effect } from "@angular/core";
import { environment } from "@environments/environment";
import type { GiphyResponse } from "../interface/giphy-interfaces";
import { GifMapper } from "../mapper/gif.mapper";
import { Gif } from "../interface/gif.interface";
import { map, tap } from "rxjs";

const loadFromLocalStorage=()=>{
    const gifFromLocalStorage = localStorage.getItem('gifHistory') ?? '{}';
    const gifs=JSON.parse(gifFromLocalStorage);
    console.log({gifs});
    return gifs;
}


@Injectable({ providedIn: 'root' })

export class gifServices {

    //Aca injectamos la dependencia de la Api que es httpClient, es una clase de Giphy-iterface.ts
    private http = inject(HttpClient);

    //Aca creo una señal, con un nuevo objet Gif para que me guarde
    //los estados de la trending
    trendingGifs = signal<Gif[]>([])
    trendingGifsLoging = signal(true)

    //HISTORIAL, esta es la señal que me guarda el cambio de historial
    searchHistory = signal<Record<string, Gif[]>>(loadFromLocalStorage())
    searchHistoryKeys = computed(() => Object.keys(this.searchHistory()))

    constructor() {
        this.laodTrendingGifs();
    }

    //LOCAL STORAGE, aca guardo el historial en el local storage
    // saveGifLocalStorage = effect(() => {
    //     const historyString = JSON.stringify(this.searchHistory());
    //     localStorage.setItem('gifHistory', historyString);
    // })


    laodTrendingGifs() {

        this.http.get<GiphyResponse>(`${environment.giphyUrl}/gifs/trending`, {
            params: {
                api_key: environment.apiKey,
                limit: 20,
            },
            //Luego de haber hecho la peticion a la api por medio de get, para que eso
            //se dispare o obtengha la respuesta, se debe hacer un subscribe.
        }).subscribe((resp) => {
            const gifs = GifMapper.mapGiphyItemsToGifArray(resp.data);
            this.trendingGifs.set(gifs)
            this.trendingGifsLoging.set(false)
            console.log({ gifs });
        })
    }

    //Search

    searchGifs(query: string) {
        return this.http.get<GiphyResponse>(`${environment.giphyUrl}/gifs/search`, {
            params: {
                api_key: environment.apiKey,
                limit: 20,
                q: query,
            }
            //mappear y transformar los datos que me trae la API
        }).pipe(
            map(({ data }) => data),
            map((items) => GifMapper.mapGiphyItemsToGifArray(items)),

            //Historial, aca me actualiza la informacion 
            tap((items) => {
                this.searchHistory.update((history) => ({
                    ...history,

                    [query.toLowerCase()]: items,
                }));
            })
        );
    }

    //mostrar historial 

    getHistoryGifs(query: string): Gif[] {
        return this.searchHistory()[query] ?? [];
    }

}