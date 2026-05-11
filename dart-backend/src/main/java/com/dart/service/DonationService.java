package com.dart.service;

import com.dart.entity.Animal;
import com.dart.entity.Donation;
import com.dart.repository.AnimalRepository;
import com.dart.repository.DonationRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class DonationService {

    @Autowired
    private DonationRepository donationRepository;

    @Autowired
    private AnimalRepository animalRepository;

    //Saves the donation and updates the related animal's raised amount.
    public Donation saveDonation(Donation donation) {
    	//Save the donation record
        Donation savedDonation = donationRepository.save(donation);

        // Update Animal's raised amount
        if (donation.getAnimal() != null && donation.getAnimal().getId() != null && donation.getAmount() != null && donation.getAmount() > 0) {
            Animal animal = animalRepository.findById(donation.getAnimal().getId()).orElse(null);

            if (animal != null) {
                double currentRaised = (animal.getDonationRaised() != null) ? animal.getDonationRaised() : 0.0;
                animal.setDonationRaised(currentRaised + donation.getAmount());
                animalRepository.save(animal);
            }
        }

        return savedDonation;
    }

    public List<Donation> getAllDonations() {
        return donationRepository.findAll();
    }
}