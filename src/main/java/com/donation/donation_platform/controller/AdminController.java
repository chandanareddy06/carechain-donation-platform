package com.donation.donation_platform.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.donation.donation_platform.repository.UserRepository;
import com.donation.donation_platform.repository.CampaignRepository;
import com.donation.donation_platform.repository.DonationRepository;

@RestController
@RequestMapping("/admin")
@CrossOrigin
public class AdminController {

    @Autowired
    private UserRepository userRepo;

    @Autowired
    private CampaignRepository campaignRepo;

    @Autowired
    private DonationRepository donationRepo;

    // ✅ Total Users
    @GetMapping("/total-users")
    public long totalUsers() {
        return userRepo.count();
    }

    // ✅ Total Campaigns
    @GetMapping("/total-campaigns")
    public long totalCampaigns() {
        return campaignRepo.count();
    }

    // ✅ Total Donations Amount
    @GetMapping("/total-donations")
    public double totalDonations() {
        return donationRepo.findAll()
                .stream()
                .mapToDouble(d -> d.getAmount())
                .sum();
    }
 
}