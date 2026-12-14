import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { SearchBox } from './search-box/search-box';
@Component({
  imports: [RouterOutlet, SearchBox],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
onSearchChange(query: string) {
    console.log('Search query:', query);
  }
}
