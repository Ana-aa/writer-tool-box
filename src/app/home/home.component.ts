import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { CountCaracterComponent } from '../count-caracter/count-caracter.component';

@Component({
  selector: 'app-home',
  imports: [RouterModule, CountCaracterComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss',
})
export class HomeComponent {}
