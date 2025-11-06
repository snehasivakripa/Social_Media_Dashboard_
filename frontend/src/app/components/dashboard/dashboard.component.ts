import { Component, Input, OnInit } from '@angular/core';
import { User } from '../../services/user.service';
import { PostService, Post } from '../../services/post.service';
import { UserService } from '../../services/user.service';
import { CommonModule } from '@angular/common';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatCardModule } from '@angular/material/card';
import { MatDividerModule } from '@angular/material/divider';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { FormsModule } from '@angular/forms';
import { PostListComponent } from '../post-list/post-list.component';

@Component({
  selector: 'app-dashboard',
    standalone:true,
    imports:[CommonModule,
      PostListComponent,
      FormsModule,
         MatCardModule,
    MatDividerModule,
    MatFormFieldModule,
    MatInputModule],
  templateUrl: './dashboard.component.html'
})
export class DashboardComponent implements OnInit {
  @Input() currentUser!: User;
  posts: Post[] = [];
  users: User[] = [];
  newPost: Post = { userId: '', content: '' };

  constructor(private postService: PostService, private userService: UserService) {}

  ngOnInit(): void {
    this.newPost.userId = this.currentUser.username;
    this.loadPosts();
    this.loadUsers();
  }

  loadPosts() {
    this.postService.getAllPosts().subscribe(posts => this.posts = posts);
  }

  loadUsers() {
    this.userService.getAllUsers().subscribe(users => this.users = users);
  }

  createPost() {
    if (!this.newPost.content) return;
    this.postService.createPost(this.newPost).subscribe(() => {
      this.newPost.content = '';
      this.loadPosts();
    });
  }

  like(post: Post) {
    this.postService.likePost(post.id!, this.currentUser.username).subscribe(() => this.loadPosts());
  }

comment(post: Post, comment: string) {
  if (!comment) return;
  this.postService.commentPost(post.id!, comment).subscribe(() => {
    this.loadPosts();
  });
}


  addFriend(friend: User) {
    this.userService.addFriend(this.currentUser.username, friend.username).subscribe(msg => alert(msg));
  }

  
}
