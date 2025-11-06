package org.example.controller;

import lombok.RequiredArgsConstructor;
import org.example.model.User;
import org.example.repository.UserRepository;
import org.example.service.UserService;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@CrossOrigin(origins = "http://localhost:4200")
@RestController
@RequestMapping("/api/users")
@RequiredArgsConstructor
public class UserController {

    private final UserService userService;

    @GetMapping("/getUsers")
    public List<User> getAllUsers(){
        return userService.getAllUsers();
    }
    @PostMapping("/register")
    public User register(@RequestBody User user) {
        return userService.register(user);
    }

    @PostMapping("/login")
    public String login(@RequestBody User user) {
        boolean success = userService.login(user.getUsername(), user.getPassword());
        System.out.println(success);
        return success ? "Login successful" : "Invalid credentials";
    }

    @PostMapping("/addFriend")
    public String addFriend(@RequestParam String userId, @RequestParam String friendId) {
        return userService.addFriend(userId, friendId);
    }

    @DeleteMapping("/delete")
    public String deleteUser(@RequestParam String userId) {
        return userService.deleteUser(userId);
    }

}

