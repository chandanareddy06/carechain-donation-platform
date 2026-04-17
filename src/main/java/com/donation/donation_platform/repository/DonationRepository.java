package com.donation.donation_platform.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.donation.donation_platform.model.Donation;

public interface DonationRepository extends JpaRepository<Donation, Long> {
}