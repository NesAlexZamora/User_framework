import { Component, OnInit } from '@angular/core';
import { User } from '../models/user';
import { UserService } from '../services/user';
import { UserComponent } from './user/user';
import { UserForm } from './user-form/user-form';
import Swal from 'sweetalert2';
import { ActivatedRoute, Router, RouterOutlet } from '@angular/router';
import { Navbar } from './navbar/navbar';
import { SharingData } from '../services/sharing-data';
import { Auth } from './auth/auth';
import { AuthService } from '../services/authService';

@Component({
  selector: 'user-app',
  imports: [RouterOutlet, Navbar],
  templateUrl: './user-app.html',
  styleUrl: './user-app.component.css'
})
export class UserApp implements OnInit {



  users: User[] = [];
  paginator: any = {};



  constructor(private router: Router, private service: UserService, private sharing: SharingData, private route: ActivatedRoute, private authService: AuthService) {


  }
  ngOnInit(): void {
    //this.service.findAll().subscribe(users => this.users = users); 
    // this.route.paramMap.subscribe(params => {
    //   const page = +(params.get('page') || '0');
    //   console.log(page);
    //   //this.service.findAllPageable(page).subscribe(pageable => this.users = pageable.content as User[]);
    // });

    this.addUser();
    this.removeUser();
    this.findUserById();
    this.pageUsersEvent();
    this.handlerLogin();
  }

  handlerLogin(){
    this.sharing.handlerLoginEventEminter.subscribe(({username, password}) => {
      console.log(username + ' ' + password);

      this.authService.loginUser({username,password}).subscribe({
        next: response => {
          const token = response.token;
          const payload = this.authService.getPayload(token);
          const user = { username: payload.sub};
          const login = {
            user: user,
            isAuth: true,
            isAdmin: payload.isAdmin
          }
          this.authService.token = token;
          this.authService.user = login;
          this.router.navigate(['/users/page/0']);
          console.log(payload);
          console.log(token);
        },
        error: error => {
          if(error.status === 401){
            Swal.fire('Error en el login',error.error.message,'error');
          }else {
            throw error;
          }
        }
      });
    })
  }

  pageUsersEvent(){
    this.sharing.pageUserEventEmitter.subscribe(pageable => {
      this.users = pageable.users
      this.paginator = pageable.paginator;
    })
  }

  findUserById() {
    this.sharing.findUserByIdEventEmitter.subscribe(id => {
      const user = this.users.find(user => user.id == id);

      this.sharing.selectUserEventEmitter.emit(user);
    })
  }

addUser(): void {
  this.sharing.newUserEventEmitter.subscribe(user => {

    /* ===================== UPDATE ===================== */
    if (user.id && user.id > 0) {

      this.service.update(user).subscribe({
        next: (userUpdated) => {

          this.users = this.users.map(u =>
            u.id === userUpdated.id ? { ...userUpdated } : u
          );

          this.router.navigate(
            ['/users'],
            { state: { users: this.users, paginator: this.paginator } }
          );

          Swal.fire({
            title: 'Actualizado',
            text: 'Usuario actualizado con éxito',
            icon: 'success',
            confirmButtonColor: '#3085d6'
          });
        },

        error: (err) => {

          // errores de validación
          if (err.status === 400) {
            this.sharing.errorsUserFormEventEmitter.emit(err.error);
            return;
          }

          // error general
          Swal.fire({
            title: 'Error',
            text: 'No se pudo actualizar el usuario',
            icon: 'error',
            confirmButtonColor: '#d33'
          });
        }
      });

    } 
    /* ===================== CREATE ===================== */
    else {

      this.service.create(user).subscribe({
        next: userNew => {

          this.users = [...this.users, userNew];

          this.router.navigate(
            ['/users'],
            { state: { users: this.users, paginator: this.paginator } }
          );

          Swal.fire({
            title: 'Guardado',
            text: 'Usuario guardado con éxito',
            icon: 'success',
            confirmButtonColor: '#3085d6'
          });
        },

        error: (err) => {

          // errores de validación
          if (err.status === 400) {
            this.sharing.errorsUserFormEventEmitter.emit(err.error);
            return;
          }

          // error general
          Swal.fire({
            title: 'Error',
            text: 'No se pudo guardar el usuario',
            icon: 'error',
            confirmButtonColor: '#d33'
          });
        }
      });
    }
  });
}


  removeUser(): void {
  this.sharing.idUserEventEmitter.subscribe(id => {
    Swal.fire({
      title: "¿Seguro que quiere eliminar?",
      text: "¡Cuidado! El dato del usuario será eliminado del sistema.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Sí!"
    }).then((result) => {

      if (result.isConfirmed) {

        this.service.remove(id).subscribe({
          next: () => {
            // Solo si el backend responde bien
            this.users = this.users.filter(user => user.id != id);

            this.router.navigate(['/users/create'], { skipLocationChange: true })
              .then(() => {
                this.router.navigate(['/users'], {
                  state: { users: this.users, paginator: this.paginator }
                });
              });

            Swal.fire({
              title: "Eliminado!",
              text: "Usuario eliminado con éxito.",
              icon: "success"
            });
          },
          error: (err) => {
            console.error(err);

            Swal.fire({
              title: "Error",
              text: "Hubo un error al eliminar el registro.",
              icon: "error"
            });
          }
        });

      }

    });
  });
}






}
