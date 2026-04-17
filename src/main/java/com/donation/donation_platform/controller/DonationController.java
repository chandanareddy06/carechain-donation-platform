package com.donation.donation_platform.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.donation.donation_platform.dto.DonationRequest;
import com.donation.donation_platform.model.Campaign;
import com.donation.donation_platform.model.Donation;
import com.donation.donation_platform.repository.CampaignRepository;
import com.donation.donation_platform.repository.DonationRepository;
import com.donation.donation_platform.service.DonationService;

@RestController
@RequestMapping("/donations")
@CrossOrigin(origins = "*")
public class DonationController {

    @Autowired
    private DonationService service;

    @Autowired
    private CampaignRepository campaignRepository;

    @Autowired
    private DonationRepository donationRepository;

    @PostMapping("/donate")
    public ResponseEntity<?> donate(@RequestBody DonationRequest request) {

        Campaign campaign = campaignRepository.findById(request.getCampaignId())
                .orElseThrow(() -> new RuntimeException("Campaign not found"));

        Donation donation = new Donation();
        donation.setAmount(request.getAmount());
        donation.setCampaign(campaign);

        donationRepository.save(donation);

        double updated = campaign.getCollectedAmount() + request.getAmount();
        campaign.setCollectedAmount(updated);

        campaignRepository.save(campaign);

        return ResponseEntity.ok(java.util.Map.of("message", "Donation successful"));
    }

    @GetMapping("/all")
    public ResponseEntity<List<Donation>> getAllDonations() {
        return ResponseEntity.ok(service.getAllDonations());
    }
}