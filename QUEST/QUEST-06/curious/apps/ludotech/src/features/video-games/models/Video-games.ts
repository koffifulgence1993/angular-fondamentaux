export interface VideoGame{
  id?:number;
  label:string;
  year:number;
  genre?:string;
}

export type VideoGames = VideoGame[];
