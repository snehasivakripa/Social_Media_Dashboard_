import { Component, OnInit,Input, EventEmitter, Output  } from '@angular/core';
import { PostService, Post } from '../../services/post.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-post-list',
    standalone:true,
        imports:[CommonModule,FormsModule],
  templateUrl: './post-list.component.html',
  styleUrls: ['./post-list.component.css']
})
export class PostListComponent implements OnInit {

    @Input() posts: Post[] = [];
@Output() likeEvent = new EventEmitter<Post>();
@Output() commentEvent = new EventEmitter<{ post: Post; comment: string }>();


  constructor(private postService: PostService) { }

  ngOnInit(): void {
    this.loadPosts();
  }

  loadPosts() {
    this.postService.getAllPosts().subscribe(posts => this.posts = posts);
  }

like(post: Post) {
  this.postService.likePost(post.id!, 'user1').subscribe(() => {
    this.loadPosts();
    this.likeEvent.emit(post);
  });
}

comment(post: Post, commentInput: HTMLInputElement) {
  const comment = commentInput.value;
  if (!comment) return;
  this.postService.commentPost(post.id!, comment).subscribe(() => {
    commentInput.value = '';
    this.loadPosts();
    this.commentEvent.emit({ post, comment });
  });
}

}
