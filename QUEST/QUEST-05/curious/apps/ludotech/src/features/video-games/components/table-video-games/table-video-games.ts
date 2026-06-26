import { Component, input, output } from '@angular/core';
// import { VideoGame, VideoGames } from '../../video-games/models/Video-games';
import {VideoGame, VideoGames} from '../../models/Video-games';

@Component({
  selector: 'app-table-video-games',
  imports: [],
  templateUrl: './table-video-games.html',
  styleUrl: './table-video-games.css',
})
export class TableVideoGames {

  items=input.required<VideoGames>();
  title=input.required<string>();
  name=input.required<string>();
  rue = input.required<string>();

  askToRemoveOneElement= output<string>();
  askToRemoveOneSpecial = output<VideoGame>();

  clickToRemove():void{
    this.askToRemoveOneElement.emit('test');
  }

  clickToRemoveSpecialElement(item:VideoGame):void{

    this.askToRemoveOneSpecial.emit(item);}

}
