import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './list.html',
  styleUrls: ['./list.css']
})
export class ListComponent implements OnInit {
  pokemons: any[] = [];

  constructor(private http: HttpClient, private cdr: ChangeDetectorRef) {}

  ngOnInit() {
    this.http.get<any>('https://pokeapi.co/api/v2/pokemon?limit=20').subscribe({
      next: (res) => {
        res.results.forEach((p: any) => {
          this.http.get<any>(p.url).subscribe({
            next: (detail) => {
              this.pokemons = [...this.pokemons, detail];
              this.cdr.detectChanges();
            }
          });
        });
      }
    });
  }
}