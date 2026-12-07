import { Component, effect, inject, signal } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { MatButton } from '@angular/material/button';
import { MatDialog } from '@angular/material/dialog';
import { DialogLoginRegisterComponent } from '../dialog-login-register/dialog-login-register.component';
import { LoggedService } from '../logged.service';
import { HomePageService, ResponseUser } from './home-page.service';
import { Router } from '@angular/router';
@Component({
  selector: 'app-home-page',
  standalone: true,
  imports: [MatIconModule, MatButton],
  templateUrl: './home-page.component.html',
  styleUrl: './home-page.component.css'
})
export class HomePageComponent {

  constructor(public logged: LoggedService, private homePageService: HomePageService, private router: Router){
    effect(() => {
      if(this.logged.isLogged()){
        this.homePageService.getUser().subscribe({
          next: (data) => {
            this.username.set(data.username);
          },
          error: (err) => {
            console.error(err);
          }
        });
      } else {
        this.username.set("");
      }
    }, {allowSignalWrites: true});
  }

  private dialog = inject(MatDialog);

  //On déclare la variable username pour stocker le nom de l'utilisateur
  username = signal<string>("");

  openDialog(){
    const dialogRef = this.dialog.open(DialogLoginRegisterComponent, {width: "600px", height: "600px"});
  }

  redirectCreateProject(){
    this.router.navigate(['/createProject']);
  }

  redirectMyproject(){
    this.router.navigate(['myProject']);
  }
}
