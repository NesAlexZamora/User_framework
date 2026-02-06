import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { User } from '../../models/user';
import Swal from 'sweetalert2';
import { SharingData } from '../../services/sharing-data';

@Component({
  selector: 'app-auth',
  imports: [FormsModule],
  templateUrl: './auth.html',
  styleUrl: './auth.css',
})
export class Auth {

  user: User;

  constructor(private sharingData: SharingData) {
    this.user = new User();
  }
  ser = {
    username: '',
    password: ''
  };

  showPassword = false;

  togglePassword(){
    this.showPassword = !this.showPassword;
  }



  onSubmit() {
    if (!this.user.username || !this.user.password) {
      Swal.fire(
        'Error de validacion',
        'Username y password requeridos',
        'error'
      );
    } else {
      this.sharingData.handlerLoginEventEminter.emit({ username: this.user.username, password: this.user.password });
    }
  }

}
