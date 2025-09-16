package com.example.computador.service;

import com.example.computador.dto.ComputadorDTO;
import com.example.computador.model.Computador;
import com.example.computador.repository.ComputadorRepository;
import jakarta.persistence.*;
import lombok.*;
import org.springframework.beans.factory.annotation.*;
import org.springframework.stereotype.Service;
import org.springframework.web.bind.annotation.*;
import org.springframework.http.ResponseEntity;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class ComputadorService {

    private final ComputadorRepository repository;

    public ComputadorService(ComputadorRepository repository) {
        this.repository = repository;
    }

    public List<ComputadorDTO> getAll() {
        return repository.findAll()
                .stream()
                .map(this::toDTO)
                .collect(Collectors.toList());
    }

    public ComputadorDTO getById(Long id) {
        return repository.findById(id)
                .map(this::toDTO)
                .orElseThrow(() -> new RuntimeException("Computador não encontrado"));
    }

    public ComputadorDTO save(ComputadorDTO dto) {
        Computador computador = toEntity(dto);
        return toDTO(repository.save(computador));
    }

    public ComputadorDTO update(Long id, ComputadorDTO dto) {
        Computador computador = repository.findById(id)
                .orElseThrow(() -> new RuntimeException("Computador não encontrado"));
        computador.setNome(dto.getNome());
        computador.setCor(dto.getCor());
        computador.setDataFabricacao(dto.getDataFabricacao());
        return toDTO(repository.save(computador));
    }

    public void delete(Long id) {
        repository.deleteById(id);
    }

    // conversores
    private ComputadorDTO toDTO(Computador computador) {
        return ComputadorDTO.builder()
                .id(computador.getId())
                .nome(computador.getNome())
                .cor(computador.getCor())
                .dataFabricacao(computador.getDataFabricacao())
                .build();
    }

    private Computador toEntity(ComputadorDTO dto) {
        return Computador.builder()
                .id(dto.getId())
                .nome(dto.getNome())
                .cor(dto.getCor())
                .dataFabricacao(dto.getDataFabricacao())
                .build();
    }
}

