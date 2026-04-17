package com.donation.donation_platform.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.donation.donation_platform.model.User;
import com.donation.donation_platform.service.UserService;

@RestController
@RequestMapping("/users")
@CrossOrigin(origins = "*")
public class UserController {

    @Autowired
    private UserService service;

    @PostMapping("/register")
    public ResponseEntity<?> register(@RequestBody User user) {
        User saved = service.register(user);
        return ResponseEntity.ok(saved);
    }

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody User user) {
        User existing = service.login(user.getEmail(), user.getPassword());

        if (existing == null) {
            return ResponseEntity.status(401).body(java.util.Map.of("error", "Invalid credentials"));
        }

        return ResponseEntity.ok(java.util.Map.of(
        	    "id", existing.getId(),
        	    "name", existing.getName(),
        	    "email", existing.getEmail(),
        	    "role", existing.getRole()
        	));
    }

    @GetMapping("/all")
    public ResponseEntity<List<User>> getAllUsers() {
        return ResponseEntity.ok(service.getAllUsers());
    }
}