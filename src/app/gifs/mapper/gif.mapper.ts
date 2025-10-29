//Este mapper, se usa para recibir los objetos que trae la APi Giphy, y transformarlo en un 
//objeto basado en nuestra clase

import { Gif } from "../interface/gif.interface";
import { GiphyItem } from "../interface/giphy-interfaces";

export class GifMapper{

    static mapGiphyItemToGif(item:GiphyItem):Gif{
        return{
            id: item.id,
            title:item.title, 
            url:item.images.original.url

        }
    }

// map funciona como iterativo del array, transformando cada uno de los 
//objetos del array de tipo GiphyItem a Gif. principalmente cambió el url de:
// item.images.original.url, a algo mas simple, url:el url del objetop
    static mapGiphyItemsToGifArray(items:GiphyItem[]): Gif[]{
        return items.map(this.mapGiphyItemToGif)
    }
}