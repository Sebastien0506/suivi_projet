import { Component, inject } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { MatButton } from '@angular/material/button';
import { Router } from '@angular/router';
import { LoginComponent } from '../login/login.component';
import { RegisterComponent } from '../register/register.component';
import { MatDialog } from '@angular/material/dialog';
import { LoggedService } from '../logged.service';
@Component({
  selector: 'app-page401',
  standalone: true,
  imports: [MatIconModule, MatButton],
  templateUrl: './page401.component.html',
  styleUrl: './page401.component.css'
})
export class Page401Component {
    constructor(private router: Router, public logged: LoggedService){}

    ngOnInit(){
        this.logged.checkLogin();
    }

    private dialog = inject(MatDialog);
    redirect(){
      this.router.navigate(['/']);
    }

    redirectLogin(){
       const dialogRef = this.dialog.open(LoginComponent, {width: "400px", height: "600px"});
       
       dialogRef.afterClosed().subscribe(result => {
        this.router.navigate(['/myProject']);
       });
    }

    redirectRegister(){
      const dialogRef = this.dialog.open(RegisterComponent, {width: "400px", height: "600px"});

      dialogRef.afterClosed().subscribe(result => {
        this.router.navigate(['/myProject']);
      })
    }
}
