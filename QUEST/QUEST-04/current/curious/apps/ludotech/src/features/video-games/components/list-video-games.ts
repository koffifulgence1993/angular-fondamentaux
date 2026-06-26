import { Component } from '@angular/core';
import { VideoGames } from '../models/Video-games';
import { TableVideoGames } from '../../../feature/videos-games/components/table-video-games/table-video-games';

@Component({
  selector: 'app-list-video-games',
  imports: [TableVideoGames],
  templateUrl: './list-video-games.html',
  styleUrl: './list-video-games.css',
})
export class ListVideoGames {
  list:VideoGames =[
    {id:1,label:"Minecraft", year: 2011},
    {id:2,label:"The Legend of Zelda: Breath of the Wild", year: 2017}
  ];

  childTitle="tableau des jeux-videos";

  removeAdd():void{
    this.list.pop();
  }

  addElement():void{
    this.list.push({id:3,label:"The Witcher 3: Wild Hunt", year: 2015});
  }

}
