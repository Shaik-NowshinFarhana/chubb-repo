import { Component, output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import{EventEmitter} from '@angular/core';

export interface SearchBox{
  query:string;
}
@Component({
  standalone: true,
  imports: [FormsModule],
  selector: 'app-search-box',
  styleUrl: './search-box.css',
  templateUrl: './search-box.html',
})
export class SearchBox {
  query='';
  searchChange=output<string>();
 
  onQueryChange(value:string)
  {this.query = value;
   this.searchChange.emit(this.query);
  }
  onSearchSubmit()
  {
    this.searchChange.emit(this.query);
  }
  clearSearch()
  {
    this.query='';
    this.searchChange.emit(this.query);
  }
}
