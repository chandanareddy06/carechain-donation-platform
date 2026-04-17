package com.donation.donation_platform.service;

import java.util.List;
import com.donation.donation_platform.model.Campaign;

public interface CampaignService {

    Campaign addCampaign(Campaign campaign);

    List<Campaign> getAllCampaigns();

    Campaign getCampaignById(Long id);

    Campaign updateCampaign(Long id, Campaign campaign);

    void deleteCampaign(Long id);
}