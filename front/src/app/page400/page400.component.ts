import { Component } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { MatButton} from '@angular/material/button';
import { Router } from '@angular/router';
@Component({
  selector: 'app-page400',
  standalone: true,
  imports: [MatIconModule, MatButton],
  templateUrl: './page400.component.html',
  styleUrl: './page400.component.css'
})
export class Page400Component {
    constructor( private router: Router){}

    redirect(){
      this.router.navigate(['/']);
    }
}
