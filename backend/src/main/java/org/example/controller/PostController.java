package org.example.controller;

import lombok.RequiredArgsConstructor;
import org.example.model.Post;
import org.example.repository.PostRepository;
import org.example.service.PostService;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;
@CrossOrigin(origins = "http://localhost:4200")
@RestController
@RequestMapping("/api/posts")
@RequiredArgsConstructor
public class PostController {

    private final PostService postService;

    @GetMapping
    public List<Post> getAllPosts() { return postService.getAllPosts(); }

    @GetMapping("/{userId}")
    public List<Post> getUserPosts(@PathVariable String userId) {
        return postService.getUserPosts(userId);
    }

    @PostMapping
    public Post createPost(@RequestBody Post post) {
        return postService.createPost(post);
    }

    @PostMapping("/like")
    public String likePost( @RequestParam("postId") String postId,
                            @RequestParam("userId") String userId) {
        return postService.likePost(postId, userId);
    }

    @PostMapping("/comment")
    public String commentPost(@RequestParam String postId, @RequestParam String comment) {
        return postService.commentPost(postId, comment);

    }
}
