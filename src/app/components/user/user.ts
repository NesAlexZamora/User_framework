import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { User } from '../../models/user';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { UserService } from '../../services/user';
import { SharingData } from '../../services/sharing-data';
import { Paginator } from '../paginator/paginator';
import { AuthService } from '../../services/authService';

@Component({
  selector: 'user',
  imports: [RouterModule, Paginator],
  templateUrl: './user.html',
  styleUrls: ['./user.component.css']
})
export class UserComponent implements OnInit {
  users: User[] = [];
  title: string = 'Listado de usuarios!';
  paginator: any = {};



  constructor(private service: UserService, private router: Router, private sharingData: SharingData, private route: ActivatedRoute, private authService :AuthService) {
    const nav = this.router.getCurrentNavigation();
    if (nav?.extras.state) {
      this.users = nav.extras.state['users'];
      this.paginator = nav.extras.state['paginator'];
    }
  }
  ngOnInit(): void {
    if (this.users.length == undefined || this.users == null || this.users.length == 0) {
      console.log('consulta findAll')
      //this.service.findAll().subscribe(users => this.users = users)


      this.route.paramMap.subscribe(params => {
        const page = +(params.get('page') || '0');
        console.log(page);
        this.service.findAllPageable(page).subscribe(pageable => {
          this.users = pageable.content as User[]
          this.paginator = pageable;
          this.sharingData.pageUserEventEmitter.emit({ users: this.users, paginator: this.paginator });
        });
      });
    }
  }

  onRemoveUser(id: number): void {
    this.sharingData.idUserEventEmitter.emit(id);

  }
  onSelecterUser(user: User): void {
    this.router.navigate(['/users/edit', user.id]);
  }

  get admin(){
    return this.authService.isAdmin();
  }
  get user(){
    return this.authService.isUser();
  }

}
