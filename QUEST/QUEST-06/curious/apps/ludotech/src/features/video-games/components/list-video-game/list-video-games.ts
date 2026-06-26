import { Component } from '@angular/core';
import { TableVideoGames } from '../table-video-games/table-video-games';
import { AddVideoGame } from '../add-video-game/add-video-game';
import { VideoGame, VideoGames } from '../../models/Video-games';

@Component({
  selector: 'app-list-video-games',
  imports: [TableVideoGames,AddVideoGame],
  templateUrl: './list-video-games.html',
  styleUrl: './list-video-games.css',
})
export class ListVideoGames {
  list:VideoGames =[
    {id:1,label:"Minecraft", year: 2011},
    {id:2,label:"The Legend of Zelda: Breath of the Wild", year: 2017}
  ];

  childTitle="tableau des jeux-videos";
  nameByCode="koffi kpo n'gboli fulgence";
  lieu = "angré chateau rue M77";
  toRemoveOneElementParent(value:string):void{
    console.info(value);
    this.list.pop();
  }

  addElement():void{
    this.list.push({id:3,label:"The Witcher 3: Wild Hunt", year: 2015});

  }

toRemoveOneElementParentSpecial(item: VideoGame): void {
    this.list = this.list.filter(
      (element: VideoGame) => element.id !== item.id
    );
  }
}


