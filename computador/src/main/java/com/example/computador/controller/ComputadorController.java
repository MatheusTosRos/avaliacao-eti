package com.example.computador.controller;

import com.example.computador.dto.ComputadorDTO;
import com.example.computador.service.ComputadorService;
import jakarta.persistence.*;
import lombok.*;
import org.springframework.beans.factory.annotation.*;
import org.springframework.web.bind.annotation.*;
import org.springframework.http.ResponseEntity;
import java.util.List;

@RestController
@RequestMapping("/computadores")
public class ComputadorController {

    @Autowired
    private final ComputadorService service;

    public ComputadorController(ComputadorService service){
        this.service = service;
    }

    @GetMapping
    public ResponseEntity<List<ComputadorDTO>> getAll() {
        return ResponseEntity.ok(service.getAll());
    }

    @GetMapping("/{id}")
    public ResponseEntity<ComputadorDTO> getById(@PathVariable Long id) {
        return ResponseEntity.ok(service.getById(id));
    }

    @PostMapping
    public ResponseEntity<ComputadorDTO> save(@RequestBody ComputadorDTO dto) {
        return ResponseEntity.ok(service.save(dto));
    }

    @PutMapping("/{id}")
    public ResponseEntity<ComputadorDTO> update(@PathVariable Long id, @RequestBody ComputadorDTO dto) {
        return ResponseEntity.ok(service.update(id, dto));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        service.delete(id);
        return ResponseEntity.noContent().build();
    }
}

