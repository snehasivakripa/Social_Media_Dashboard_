import { Component } from '@angular/core';
import { UserService, User } from '../../services/user.service';
import { EventEmitter, Output } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-user-register',
  standalone:true,
  imports:[CommonModule,
    FormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule],
  templateUrl: './user-register.component.html'
})
export class UserRegisterComponent {
  @Output() registrationSuccess = new EventEmitter<User>();
  
  user: User = { username: '', password: '' };
  message = '';

  constructor(private userService: UserService) {}

  register() {
    if (!this.user.username || !this.user.password) {
      this.message = 'Please fill in all fields';
      return;
    }

    this.userService.register(this.user).subscribe({
      next: (registeredUser) => {
        this.message = 'Registration successful!';
        this.registrationSuccess.emit(registeredUser);
      },
      error: (err) => {
        console.error(err);
        this.message = 'Registration failed. Try again.';
      }
    });
  }
}
