package com.donation.donation_platform.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import com.donation.donation_platform.model.Campaign;

@Repository
public interface CampaignRepository extends JpaRepository<Campaign, Long> {
}