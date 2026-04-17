package com.donation.donation_platform.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.donation.donation_platform.model.User;
import com.donation.donation_platform.repository.UserRepository;

@Service
public class UserServiceImpl implements UserService {

    @Autowired
    private UserRepository repository;

    @Override
    public User register(User user) {
        return repository.save(user);
    }

    @Override
    
    public User login(String email, String password) {
        try {
            User existing = repository.findByEmail(email);

            if (existing == null) {
                System.out.println("User not found");
                return null;
            }

            if (!existing.getPassword().equals(password)) {
                System.out.println("Wrong password");
                return null;
            }

            return existing;

        } catch (Exception e) {
            e.printStackTrace(); 
            return null;
        }
    }
    @Override
    public List<User> getAllUsers() {
        return repository.findAll();
    }

    @Override
    public User getUserById(Long id) {
        return repository.findById(id).orElse(null);
    }

    @Override
    public void deleteUser(Long id) {
        repository.deleteById(id);
    }

    @Override
    public User updateUser(Long id, User user) {
        User existing = repository.findById(id).orElse(null);
        if (existing != null) {
            existing.setName(user.getName());
            existing.setEmail(user.getEmail());
            existing.setPassword(user.getPassword());
            existing.setRole(user.getRole());
            return repository.save(existing);
        }
        return null;
    }
}