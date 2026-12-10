import { Component, inject } from '@angular/core';
import { MatButton } from '@angular/material/button';
import { LoginComponent } from '../login/login.component';
import { RegisterComponent } from '../register/register.component';
import { MatDialog } from '@angular/material/dialog';
import { Router } from '@angular/router';
@Component({
  selector: 'app-dialog-login-register',
  standalone: true,
  imports: [MatButton],
  templateUrl: './dialog-login-register.component.html',
  styleUrl: './dialog-login-register.component.css'
})
export class DialogLoginRegisterComponent {
   
  constructor(private router : Router){}

  private dialog = inject(MatDialog);

  //On ferme tous les dialog ouvert
  closeDialog(){
      this.dialog.closeAll();
  }

  //On ouvre le dialog pour la connexion
  openDialoLogin(){
    //On affiche le formulaire pour la connexion
    const dialogRef = this.dialog.open(LoginComponent, {width: "400px", height: "600px"});
    //Après avoir fermer le formulaire on redirige l'utilisateur
    dialogRef.afterClosed().subscribe(result => {
      // this.router.navigate(["/"]);
      //On appel la fonction pour fermer tous les dialogs
      this.closeDialog();
    })
  }


  openDialogRegister(){
    const dialogRef = this.dialog.open(RegisterComponent, {width: "400px", height: "600px"});
    dialogRef.afterClosed().subscribe(result => {
      this.router.navigate(["/"]);
      this.closeDialog();
    })
  }
}
