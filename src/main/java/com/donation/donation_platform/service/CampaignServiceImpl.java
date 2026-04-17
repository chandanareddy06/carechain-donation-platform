package com.donation.donation_platform.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.donation.donation_platform.model.Campaign;
import com.donation.donation_platform.repository.CampaignRepository;

@Service
public class CampaignServiceImpl implements CampaignService {

    @Autowired
    private CampaignRepository repository;

    @Override
    public Campaign addCampaign(Campaign campaign) {
        return repository.save(campaign);
    }

    @Override
    public List<Campaign> getAllCampaigns() {
        return repository.findAll();
    }

    @Override
    public Campaign getCampaignById(Long id) {
        return repository.findById(id)
                .orElseThrow(() -> new RuntimeException("Campaign not found with id: " + id));
    }

    @Override
    public Campaign updateCampaign(Long id, Campaign campaign) {

        Campaign existing = repository.findById(id)
                .orElseThrow(() -> new RuntimeException("Campaign not found"));

        existing.setTitle(campaign.getTitle());
        existing.setDescription(campaign.getDescription());
        existing.setTargetAmount(campaign.getTargetAmount());

        return repository.save(existing);
    }

    @Override
    public void deleteCampaign(Long id) {

        Campaign existing = repository.findById(id)
                .orElseThrow(() -> new RuntimeException("Campaign not found"));

        repository.delete(existing);
    }
}