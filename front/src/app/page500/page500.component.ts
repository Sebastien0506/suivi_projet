import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';
import { MatButton } from '@angular/material/button';
@Component({
  selector: 'app-page500',
  standalone: true,
  imports: [MatIconModule, MatButton],
  templateUrl: './page500.component.html',
  styleUrl: './page500.component.css'
})
export class Page500Component {
   constructor(private router: Router){}

   redirectHomePage(){
    this.router.navigate(['/']);
   }
}
