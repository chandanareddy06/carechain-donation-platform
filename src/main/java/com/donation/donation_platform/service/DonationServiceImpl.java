package com.donation.donation_platform.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.donation.donation_platform.model.*;
import com.donation.donation_platform.repository.*;

@Service
public class DonationServiceImpl implements DonationService {
	@Autowired
	private EmailService emailService;
    @Autowired
    private DonationRepository donationRepo;

    @Autowired
    private UserRepository userRepo;

    @Autowired
    private CampaignRepository campaignRepo;

    @Override
    public Donation makeDonation(Long userId, Long campaignId, double amount) {

        User user = userRepo.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));

        Campaign campaign = campaignRepo.findById(campaignId)
                .orElseThrow(() -> new RuntimeException("Campaign not found"));

        // Update collected amount
        campaign.setCollectedAmount(
            campaign.getCollectedAmount() + amount
        );

        Donation donation = new Donation();
        donation.setAmount(amount);
        donation.setUser(user);
        donation.setCampaign(campaign);
        emailService.sendEmail(
        	    user.getEmail(),
        	    "Thank you for donating ₹" + donation.getAmount()
        	);

        return donationRepo.save(donation);
    }

    @Override
    public List<Donation> getAllDonations() {
        return donationRepo.findAll();
    }
}