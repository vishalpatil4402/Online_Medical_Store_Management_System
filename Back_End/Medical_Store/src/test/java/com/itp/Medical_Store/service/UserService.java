package com.itp.Medical_Store.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import com.itp.Medical_Store.exception.UserNotFoundException;
import com.itp.Medical_Store.model.User;
import com.itp.Medical_Store.repository.UserRepository;

@Service
public class UserService {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;  

    public User saveUser(User user) {
        user.setPassword(passwordEncoder.encode(user.getPassword()));
        return userRepository.save(user);
    }

    public User updateUser(int userid, User updatedUser) {
        User user = getUserById(userid);
        user.setUsername(updatedUser.getUsername());
        user.setEmail(updatedUser.getEmail());

        if (!updatedUser.getPassword().equals(user.getPassword())) {
            user.setPassword(passwordEncoder.encode(updatedUser.getPassword()));
        }

        user.setUserType(updatedUser.getUserType());
        return userRepository.save(user);
    }

    public List<User> getAllUsers() {
        return userRepository.findAll();
    }

    public User getUserById(int userid) {
        return userRepository.findById(userid)
                .orElseThrow(() -> new UserNotFoundException("User with ID " + userid + " not found"));
    }

    public void deleteUser(int userid) {
        User user = userRepository.findById(userid)
                .orElseThrow(() -> new UserNotFoundException("User with ID " + userid + " not found"));

        if (user.getOrders() != null) {
            user.getOrders().forEach(order -> {
                order.setUser(null);
            });
        }

        userRepository.delete(user);
    }
}
