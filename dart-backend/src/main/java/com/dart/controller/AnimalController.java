package com.dart.controller;

import com.dart.entity.Animal;
import com.dart.service.AnimalService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/animals")
@CrossOrigin(origins = "http://localhost:5173")
public class AnimalController {

    @Autowired
    private AnimalService animalService;

    @GetMapping
    public List<Animal> getAllAnimals() {
        return animalService.getAllAnimals();
    }

    @PostMapping
    public Animal addAnimal(@RequestBody Animal animal) {
        // Set sensible defaults when Admin adds a new animal
        if (animal.getDonationRaised() == null) {
            animal.setDonationRaised(0.0);
        }
        if (animal.getStatus() == null || animal.getStatus().isEmpty()) {
            animal.setStatus("In Treatment");
        }
        if (animal.getDonationTarget() == null || animal.getDonationTarget() <= 0) {
            animal.setDonationTarget(5000.0);
        }

        return animalService.saveAnimal(animal);
    }
}