package org.example.service;

import lombok.RequiredArgsConstructor;
import org.example.model.User;
import org.example.repository.UserRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
@RequiredArgsConstructor
public class UserService {

    private final UserRepository userRepository;

    public User register(User user) {
        return userRepository.save(user);
    }

    public boolean login(String username, String password) {
        Optional<User> user = userRepository.findByUsername(username);
        return user.isPresent() && user.get().getPassword().equals(password);
    }

    public String addFriend(String userId, String friendId) {
        Optional<User> userOpt = userRepository.findById(userId);
        Optional<User> friendOpt = userRepository.findById(friendId);

        if(userOpt.isPresent() && friendOpt.isPresent()){
            User user = userOpt.get();
            if(!user.getFriendIds().contains(friendId)){
                user.getFriendIds().add(friendId);
                userRepository.save(user);
            }
            return "Friend added";
        }
        return "User or Friend not found";
    }

    public List<User> getAllUsers() {
        return userRepository.findAll();
    }

    public String deleteUser(String userId) {
        if(userRepository.existsById(userId)) {
            userRepository.deleteById(userId);
            return "User deleted successfully";
        } else {
            return "User not found";
        }
    }
}

