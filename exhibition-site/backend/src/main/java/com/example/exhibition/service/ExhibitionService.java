package com.example.exhibition.service;

import java.time.OffsetDateTime;
import java.util.List;
import java.util.Optional;
import java.util.UUID;

import org.springframework.stereotype.Service;

import com.example.exhibition.model.Exhibition;
import com.example.exhibition.repository.ExhibitionRepository;

@Service
public class ExhibitionService {

    private final ExhibitionRepository repo;

    public ExhibitionService(ExhibitionRepository repo) {
        this.repo = repo;
    }

    public List<Exhibition> getAllExhibitions() {
        return repo.findAll();
    }

    public Optional<Exhibition> getExhibitionById(String id) {
        return repo.findById(id);
    }

    public Exhibition createExhibition(Exhibition exhibition) {
        if (exhibition.getId() == null || exhibition.getId().isEmpty()) {
            exhibition.setId(UUID.randomUUID().toString());
        }
        return repo.save(exhibition);
    }

    public Optional<Exhibition> updateExhibition(String id, Exhibition input) {
        return repo.findById(id).map(existing -> {
            if (input.getName() != null) existing.setName(input.getName());
            if (input.getCity() != null) existing.setCity(input.getCity());
            if (input.getVenue() != null) existing.setVenue(input.getVenue());
            if (input.getStartDate() != null) existing.setStartDate(input.getStartDate());
            if (input.getEndDate() != null) existing.setEndDate(input.getEndDate());
            if (input.getSourceUrl() != null) existing.setSourceUrl(input.getSourceUrl());
            return repo.save(existing);
        });
    }

    public boolean deleteExhibition(String id) {
        if (!repo.existsById(id)) return false;
        repo.deleteById(id);
        return true;
    }

    public boolean isOngoing(String id) {
        Optional<Exhibition> opt = repo.findById(id);
        if (opt.isEmpty()) return false;
        Exhibition e = opt.get();
        OffsetDateTime now = OffsetDateTime.now();
        OffsetDateTime start = e.getStartDate();
        OffsetDateTime end = e.getEndDate();
        if (start == null && end == null) return false;
        if (start != null && end != null) return !now.isBefore(start) && !now.isAfter(end);
        if (start != null) return !now.isBefore(start);
        return end == null || !now.isAfter(end);
    }
}