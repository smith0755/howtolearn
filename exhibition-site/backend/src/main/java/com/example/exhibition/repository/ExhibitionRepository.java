package com.example.exhibition.repo;

import org.springframework.data.jpa.repository.JpaRepository;

import com.example.exhibition.model.Exhibition;

public interface ExhibitionRepository extends JpaRepository<Exhibition, String> {
}