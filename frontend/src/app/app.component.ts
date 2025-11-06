import { Component } from '@angular/core';
import { User } from './services/user.service';
import { MatToolbarModule } from '@angular/material/toolbar';
import { UserRegisterComponent } from './components/user-register/user-register.component';
import { UserLoginComponent } from './components/user-login/user-login.component';
import { DashboardComponent } from './components/dashboard/dashboard.component';
import { CommonModule } from '@angular/common';
import { PostListComponent } from './components/post-list/post-list.component';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { FormsModule } from '@angular/forms'; 
import { HttpClientModule } from '@angular/common/http';
@Component({
  selector: 'app-root',
    standalone:true,
    imports: [
    CommonModule,
    HttpClientModule,
     MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    FormsModule,
    MatToolbarModule,
    PostListComponent,
    UserRegisterComponent,
    UserLoginComponent,
    DashboardComponent
  ],
  templateUrl: './app.component.html'
})
export class AppComponent {
  isLoggedIn = false;
  currentUser!: User;

  onLogin(user: User) {
    this.currentUser = user;
    this.isLoggedIn = true;
  }

  onRegister(user: User) {
    this.currentUser = user;
    this.isLoggedIn = true;  // Auto-login after registration
  }
}
