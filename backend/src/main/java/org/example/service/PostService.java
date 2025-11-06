package org.example.service;

import lombok.RequiredArgsConstructor;
import org.example.model.Post;
import org.example.repository.PostRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
@RequiredArgsConstructor
public class PostService {

    private final PostRepository postRepository;

    public List<Post> getAllPosts() {
        return postRepository.findAll();
    }

    public List<Post> getUserPosts(String userId) {
        return postRepository.findByUserId(userId);
    }

    public Post createPost(Post post) {
        return postRepository.save(post);
    }

    public String likePost(String postId, String userId) {
        Optional<Post> postOpt = postRepository.findById(postId);
        if(postOpt.isPresent()){
            Post post = postOpt.get();
            if(!post.getLikes().contains(userId)){
                post.getLikes().add(userId);
                postRepository.save(post);
            }
            return "Post liked";
        }
        return "Post not found";
    }

    public String commentPost(String postId, String comment) {
        Optional<Post> postOpt = postRepository.findById(postId);
        if(postOpt.isPresent()){
            Post post = postOpt.get();
            post.getComments().add(comment);
            postRepository.save(post);
            return "Comment added";
        }
        return "Post not found";
    }
}
