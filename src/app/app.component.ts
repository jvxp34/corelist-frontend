import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router'; // 👈 IMPORTANTE

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet], // 👈 AQUI
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {}
