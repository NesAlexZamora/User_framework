import { Component, Input } from '@angular/core';
import { Route, Router, RouterModule } from '@angular/router';
import { User } from '../../models/user';
import { AuthService } from '../../services/authService';
import Swal from 'sweetalert2';


@Component({
  selector: 'navbar',
  imports: [RouterModule],
  templateUrl: './navbar.html',
  styleUrls: ['./navbar.component.css']

})
export class Navbar {

  constructor(private authService: AuthService, private router: Router) {

  }
  @Input() users: User[] = [];

  @Input() paginator = {}

  get login() {
    return this.authService.user;
  }

  get admin() {
    return this.authService.isAdmin();
  }
  get user(){
    return this.authService.isUser();
  }
  

  handlerLogout() {
  Swal.fire({
    title: '¿Cerrar sesión?',
    text: 'Tu sesión actual se cerrará',
    icon: 'warning',
    showCancelButton: true,
    confirmButtonColor: '#0d6efd',
    cancelButtonColor: '#6c757d',
    confirmButtonText: 'Sí, cerrar sesión',
    cancelButtonText: 'Cancelar'
  }).then((result) => {
    if (result.isConfirmed) {
      this.authService.logout();
      this.router.navigate(['/login']);

      Swal.fire({
        icon: 'success',
        title: 'Sesión cerrada',
        text: 'Has salido correctamente',
        timer: 1500,
        showConfirmButton: false
      });
    }
  });
}

}
