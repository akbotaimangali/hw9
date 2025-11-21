import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';   //  ОБЯЗАТЕЛЬНО!

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterLink],  //  добавляем RouterLink
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {}
