package com.example.exhibition.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.example.exhibition.model.Exhibition;

public interface ExhibitionRepository extends JpaRepository<Exhibition, String> {
}