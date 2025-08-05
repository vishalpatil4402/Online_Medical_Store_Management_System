package com.itp.Medical_Store.controller;

import java.security.Principal;
import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

import com.itp.Medical_Store.model.User;
import com.itp.Medical_Store.repository.UserRepository;
import com.itp.Medical_Store.service.UserService;

@RestController
@CrossOrigin(origins = "http://localhost:5173", allowCredentials = "true")
public class UserController {

    @Autowired
    private UserService userService;

    @Autowired
    private UserRepository userRepository;

    @GetMapping("/showAllUser")
    public List<User> listOfUsers() {
        return userService.getAllUsers();
    }

    @PostMapping("/addUserForm")
    public ResponseEntity<?> addUser(@RequestBody User user) {
        Optional<User> existing = userRepository.findByEmail(user.getEmail());
        if (existing.isPresent()) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body("Email already exists");
        }
        User savedUser = userService.saveUser(user);
        return ResponseEntity.ok(savedUser);
    }

   

    @GetMapping("/updateUserForm/{userid}")
    public ResponseEntity<?> showUpdateForm(@PathVariable("userid") int userid) {
        User user = userService.getUserById(userid);
        return ResponseEntity.ok(user);
    }

    @PutMapping("/updateUserForm")
    public ResponseEntity<?> updateUser(@RequestBody User user) {
        Optional<User> existingUser = userRepository.findByEmail(user.getEmail());

        if (existingUser.isPresent() && existingUser.get().getUserid() != user.getUserid()) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body("Email already exists");
        }

        userService.updateUser(user.getUserid(), user);
        return ResponseEntity.ok("User updated successfully");
    }

    @DeleteMapping("/deleteUser/{userid}")
    public ResponseEntity<?> deleteUser(@PathVariable("userid") int userid) {
        try {
            userService.deleteUser(userid);
            return ResponseEntity.ok("User deleted successfully");
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body("Failed to delete user: " + e.getMessage());
        }
    }

    @GetMapping("/api/user/current-user")
    public ResponseEntity<?> getCurrentUser(Principal principal) {
        if (principal == null) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body("User not authenticated");
        }

        User user = userRepository.findByUsername(principal.getName());
        if (user == null) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body("User not found");
        }

        return ResponseEntity.ok(user);
    }
}
