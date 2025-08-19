import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ItemsService } from '../services/items.service';
import { Item } from '../store/item';
import { Store } from '@ngrx/store';
import { selectAllItems } from '../store/items.selectors';
import { ItemsState } from '../store/items.reducer';

@Component({
  selector: 'app-item-list',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div *ngFor="let item of items$ | async">
      <h3>{{item.nombre}}</h3>
      <p>{{item.descripcion}}</p>
      <p>👍 {{item.votosPos}} 👎 {{item.votosNeg}}</p>
    </div>
  `
})
export class ItemList implements OnInit {
  items$!: any; // inicialización en ngOnInit

  constructor(
    private api: ItemsService,
    private store: Store<ItemsState>
  ) {}

  ngOnInit() {
    this.items$ = this.store.select(selectAllItems);
    this.api.loadAll().subscribe();
  }

  addItem(data: Item) {
    this.api.add(data).subscribe();
  }
}


