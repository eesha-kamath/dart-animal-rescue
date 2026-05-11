package com.dart.controller;

import com.dart.entity.Rescue;
import com.dart.service.RescueService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/rescues")
@CrossOrigin(origins = "http://localhost:5173")
public class RescueController {

    @Autowired
    private RescueService rescueService;
    
    //Public endpoint: Anyone can report a rescue
    
    @PostMapping
    public Rescue reportRescue(@RequestBody Rescue rescue) {
        // Set default status if not provided
        if (rescue.getStatus() == null || rescue.getStatus().isEmpty()) {
            rescue.setStatus("Pending");
        }
        return rescueService.saveRescue(rescue);
    }

    //Admin can view all rescue requests
    
    @GetMapping
    public List<Rescue> getAllRescues() {
        return rescueService.getAllRescues();
    }
}