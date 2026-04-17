package com.donation.donation_platform.service;

import java.util.List;
import com.donation.donation_platform.model.User;

public interface UserService {
    User register(User user);
    User login(String email, String password);
    List<User> getAllUsers();
    User getUserById(Long id);
    void deleteUser(Long id);
    User updateUser(Long id, User user);
}