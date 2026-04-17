package com.donation.donation_platform.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.donation.donation_platform.model.User;

public interface UserRepository extends JpaRepository<User, Long> {
    User findByEmail(String email);
}