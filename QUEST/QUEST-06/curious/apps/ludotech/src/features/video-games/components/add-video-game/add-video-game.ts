import { Component } from '@angular/core';
import { VideoGame } from '../../models/Video-games';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-add-video-game',
  imports: [FormsModule],
  templateUrl: './add-video-game.html',
  styleUrl: './add-video-game.css',
})
export class AddVideoGame {

   videoGame: VideoGame = {
    label:"",
    year: (new Date()).getFullYear()
   }

   
   save(): void {
      console.info(this.videoGame);
   }
}
