import { Routes } from '@angular/router';
import { LoginComponent } from './login/login.component';
import { RegisterComponent } from './register/register.component';
import { ResetPasswordComponent } from './reset-password/reset-password.component';
import { PageResetPasswordComponent } from './page-reset-password/page-reset-password.component';
import { UserProfileComponent } from './user-profile/user-profile.component';
import { MyProjectComponent } from './my-project/my-project.component';
import { CreateProjectComponent } from './create-project/create-project.component';
import { UpdateProjectComponent } from './update-project/update-project.component';
import { Page400Component } from './page400/page400.component';
import { Page401Component } from './page401/page401.component';
import { Page404Component } from './page404/page404.component';
import { Page500Component } from './page500/page500.component';
import { HomePageComponent } from './home-page/home-page.component';

export const routes: Routes = [
    {path: '', component: HomePageComponent},
    {path: 'login', component: LoginComponent},
    {path: 'register', component: RegisterComponent},
    {path: 'reset_password', component: ResetPasswordComponent},
    {path: 'pageResetPassword', component: PageResetPasswordComponent},
    {path: 'userProfile', component: UserProfileComponent},
    {path: 'myProject', component: MyProjectComponent},
    {path: 'createProject', component: CreateProjectComponent},
    {path: 'updateProject', component: UpdateProjectComponent},
    {path: 'page400', component: Page400Component},
    {path: 'page401', component: Page401Component},
    {path: 'page500', component: Page500Component},
    {path: 'page404', component: Page404Component},
];
