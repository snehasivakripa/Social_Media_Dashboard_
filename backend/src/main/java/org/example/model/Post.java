package org.example.model;

import lombok.*;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

import java.util.ArrayList;
import java.util.Date;
import java.util.List;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
@Document(collection = "posts")
public class Post {
    @Id
    private String id;
    private String userId;  // user who created the post
    private String content;
    @Builder.Default
    private Date createdAt = new Date();
    @Builder.Default
    private List<String> likes = new ArrayList<>();
    @Builder.Default
    private List<String> comments = new ArrayList<>();
}
