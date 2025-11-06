import { Component, EventEmitter, Output } from '@angular/core';
import { UserService, User } from '../../services/user.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-user-login',
  standalone:true,
      imports:[CommonModule,FormsModule,    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule],
  templateUrl: './user-login.component.html'
})
export class UserLoginComponent {
  @Output() loginSuccess = new EventEmitter<User>();
  user: User = { username: '', password: '' };
  message = '';

  constructor(private userService: UserService) {}

  login() {
    this.userService.login(this.user).subscribe(msg => {
      this.message = msg;
      console.log(msg)
      if (msg === 'Login successful') {
        this.loginSuccess.emit(this.user);
      }
    });
  }
}
