package com.dart.controller;

import com.dart.entity.Donation;
import com.dart.service.DonationService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/donations")
@CrossOrigin(origins = "http://localhost:5173")
public class DonationController {

    @Autowired
    private DonationService donationService;

    @PostMapping
    public Donation addDonation(@RequestBody Donation donation) {
        return donationService.saveDonation(donation);
    }

    @GetMapping
    public List<Donation> getAllDonations() {
        return donationService.getAllDonations();
    }
}