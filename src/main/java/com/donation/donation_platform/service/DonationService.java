package com.donation.donation_platform.service;

import java.util.List;
import com.donation.donation_platform.model.Donation;

public interface DonationService {

    Donation makeDonation(Long userId, Long campaignId, double amount);

    List<Donation> getAllDonations();
}