package com.example.computador.controller;

import com.example.computador.dto.PerifericoDTO;
import com.example.computador.service.PerifericoService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import jakarta.persistence.*;
import lombok.*;
import org.springframework.beans.factory.annotation.*;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/perifericos")
public class PerifericoController {

    @Autowired
    private final PerifericoService service;

    public PerifericoController(PerifericoService service){
        this.service = service;
    }

    @GetMapping
    public ResponseEntity<List<PerifericoDTO>> getAll() {
        return ResponseEntity.ok(service.getAll());
    }

    @GetMapping("/{id}")
    public ResponseEntity<PerifericoDTO> getById(@PathVariable Long id) {
        return ResponseEntity.ok(service.getById(id));
    }

    @PostMapping
    public ResponseEntity<PerifericoDTO> save(@RequestBody PerifericoDTO dto) {
        return ResponseEntity.ok(service.save(dto));
    }

    @PutMapping("/{id}")
    public ResponseEntity<PerifericoDTO> update(@PathVariable Long id, @RequestBody PerifericoDTO dto) {
        return ResponseEntity.ok(service.update(id, dto));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        service.delete(id);
        return ResponseEntity.noContent().build();
    }
}