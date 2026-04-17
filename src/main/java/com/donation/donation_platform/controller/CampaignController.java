package com.donation.donation_platform.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.donation.donation_platform.model.Campaign;
import com.donation.donation_platform.service.CampaignService;
import com.donation.donation_platform.model.User;
import com.donation.donation_platform.repository.UserRepository;
@RestController
@RequestMapping("/campaigns")

@CrossOrigin(origins = "http://localhost:5173")
public class CampaignController {
	@Autowired
	private UserRepository userRepository;
    @Autowired
    private CampaignService service;

   
    // Get All
    @GetMapping("/all")
    public ResponseEntity<List<Campaign>> getAllCampaigns() {
        return ResponseEntity.ok(service.getAllCampaigns());
    }
    

    // Get By ID
    @GetMapping("/{id}")
    public ResponseEntity<Campaign> getCampaign(@PathVariable Long id) {
        return ResponseEntity.ok(service.getCampaignById(id));
    }

    // Update
    @PutMapping("/update/{id}")
    public ResponseEntity<Campaign> updateCampaign(
            @PathVariable Long id,
            @RequestBody Campaign campaign,
            @RequestParam Long userId) {

        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));

        Campaign existing = service.getCampaignById(id);

        // ✅ Only ADMIN
        if (!"ADMIN".equals(user.getRole())) {
            throw new RuntimeException("Access Denied");
        }

        //  OWNERSHIP CHECK
        if (!existing.getCreatedBy().getId().equals(user.getId())) {
            throw new RuntimeException("You can update only your campaigns");
        }

        return ResponseEntity.ok(service.updateCampaign(id, campaign));
    }

    // Delete
    @DeleteMapping("/delete/{id}")
    public ResponseEntity<String> deleteCampaign(
            @PathVariable Long id,
            @RequestParam Long userId) {

        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));

        if (!"ADMIN".equals(user.getRole())) {
            throw new RuntimeException("Access Denied");
        }

        service.deleteCampaign(id);

        return ResponseEntity.ok("Campaign deleted successfully");
    }
    @PostMapping("/add")
    public ResponseEntity<Campaign> addCampaign(
            @RequestBody Campaign campaign,
            @RequestParam Long userId) {

        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));

        campaign.setCreatedBy(user); 

        return ResponseEntity.ok(service.addCampaign(campaign));
    }
}