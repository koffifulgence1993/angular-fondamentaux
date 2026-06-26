import { Component, input } from '@angular/core';
import { VideoGames } from '../../../../features/video-games/models/Video-games';

@Component({
  selector: 'app-table-video-games',
  imports: [],
  templateUrl: './table-video-games.html',
  styleUrl: './table-video-games.css',
})
export class TableVideoGames {
items = input.required<VideoGames>();
title= input.required<string>();
}
