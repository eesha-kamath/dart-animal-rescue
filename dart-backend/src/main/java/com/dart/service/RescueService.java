package com.dart.service;

import com.dart.entity.Rescue;
import com.dart.repository.RescueRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class RescueService {

    @Autowired
    private RescueRepository rescueRepository;

    public Rescue saveRescue(Rescue rescue) {
        return rescueRepository.save(rescue);
    }

    public List<Rescue> getAllRescues() {
        return rescueRepository.findAll();
    }
}