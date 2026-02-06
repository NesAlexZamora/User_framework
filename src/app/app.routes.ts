import { Routes } from '@angular/router';
import { UserComponent } from './components/user/user';
import { UserForm } from './components/user-form/user-form';
import { Auth } from './components/auth/auth';
import { authGuard } from './guards/auth-guard';
import { Forbidden403 } from './components/forbidden403/forbidden403';

export const routes: Routes = [
    {
        path: '',
        pathMatch:'full',
        redirectTo: 'login'
    },
    {
        path: 'users',
        component:UserComponent,
        canActivate: [authGuard]
    },
    {
        path:'users/create',
        component: UserForm,
        canActivate: [authGuard]
    },
    {
        path: 'users/edit/:id',
        component: UserForm,
        canActivate: [authGuard]
    },
    {
        path: 'users/page/:page',
        component: UserComponent,
        canActivate: [authGuard]
    },
    {
        path:'login',
        component:Auth
    },
    {
        path:'forbidden',
        component:Forbidden403
       
    }
];
