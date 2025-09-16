package com.example.computador.service;


import com.example.computador.dto.PerifericoDTO;
import com.example.computador.model.Periferico;
import com.example.computador.repository.;
import jakarta.persistence.*;
import lombok.*;
import org.springframework.beans.factory.annotation.*;
import org.springframework.stereotype.Service;
import org.springframework.web.bind.annotation.*;
import org.springframework.http.ResponseEntity;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class PerifericoService {

    private final PerifericoRepository repository;

    public PerifericoService(PerifericoRepository repository) {
        this.repository = repository;
    }

    public List<PerifericoDTO> getAll() {
        return repository.findAll()
                .stream()
                .map(this::toDTO)
                .collect(Collectors.toList());
    }

    public PerifericoDTO getById(Long id) {
        return repository.findById(id)
                .map(this::toDTO)
                .orElseThrow(() -> new RuntimeException("Periferico não encontrado"));
    }

    public PerifericoDTO save(PerifericoDTO dto) {
        Periferico periferico = toEntity(dto);
        return toDTO(repository.save(periferico));
    }

    public PerifericoDTO update(Long id, PerifericoDTO dto) {
        Periferico periferico = repository.findById(id)
                .orElseThrow(() -> new RuntimeException("Periferico não encontrado"));
        periferico.setNome(dto.getNome());
        return toDTO(repository.save(periferico));
    }

    public void delete(Long id) {
        repository.deleteById(id);
    }

    // conversores
    private PerifericoDTO toDTO(Periferico periferico) {
        return PerifericoDTO.builder()
                .id(periferico.getId())
                .nome(periferico.getNome())
                .build();
    }

    private Periferico toEntity(PerifericoDTO dto) {
        return Periferico.builder()
                .id(dto.getId())
                .nome(dto.getNome())
                .build();
    }
}
