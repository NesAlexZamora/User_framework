import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { User } from '../../models/user';
import { SharingData } from '../../services/sharing-data';
import { ActivatedRoute, Router } from '@angular/router';
import { UserService } from '../../services/user';

@Component({
  selector: 'app-user-form',
  imports: [FormsModule],
  templateUrl: './user-form.html',
  styleUrls: ['./user-form.component.css']
})
export class UserForm implements OnInit {
  user: User;
  errors: any = {};

  constructor(private router: Router, private sharingData: SharingData, private route: ActivatedRoute, private service: UserService) {

    this.user = new User();

  }
  ngOnInit(): void {
    this. sharingData.errorsUserFormEventEmitter.subscribe(errors => this.errors = errors)
    this.sharingData.selectUserEventEmitter.subscribe(user => this.user = user)
    this.route.paramMap.subscribe(params => {
      const id: number = +(params.get('id') || '0');
      if (id > 0) {
        this.sharingData.findUserByIdEventEmitter.emit(id);
        this.service.finById(id).subscribe(user => this.user = user);
      }
    })
  }


  onSubmit(userForm: NgForm): void {
   // if (userForm.valid) {
      this.sharingData.newUserEventEmitter.emit(this.user);
      console.log(this.user);
   // }

    userForm.reset();
    userForm.resetForm();
  }

  onClear(userForm: NgForm): void {
    this.user = new User();
    userForm.reset();
    userForm.resetForm();
  }

  goBack(): void {
    this.router.navigate(['/users']);
  }

}
