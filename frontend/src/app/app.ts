// src/app/app.ts
import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NavComponent } from './components/nav/nav';
import { FooterComponent } from './components/footer/footer'; 
// (dacă ai și o componentă Footer; altfel, poți ignora)

@Component({
  standalone: true,
  selector: 'app-root',
  imports: [RouterOutlet, NavComponent, FooterComponent],
  templateUrl: './app.html',
  styleUrls: ['./app.scss']
})
export class App {}
