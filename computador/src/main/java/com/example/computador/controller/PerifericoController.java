package com.example.computador.controller;

import com.example.computador.dto.PerifericoDTO;
import com.example.computador.service.PerifericoService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/perifericos")
@CrossOrigin(origins = "http://localhost:5173")
public class PerifericoController {

    private final PerifericoService service;

    public PerifericoController(PerifericoService service) {
        this.service = service;
    }

    @GetMapping
    public ResponseEntity<List<PerifericoDTO>> listarTodos() {
        return ResponseEntity.ok(service.listarTodos());
    }

    @GetMapping("/{id}")
    public ResponseEntity<PerifericoDTO> buscarPorId(@PathVariable Long id) {
        PerifericoDTO dto = service.buscarPorId(id);
        return dto != null ? ResponseEntity.ok(dto) : ResponseEntity.notFound().build();
    }

    @PostMapping
    public ResponseEntity<PerifericoDTO> salvar(@RequestBody PerifericoDTO dto) {
        return ResponseEntity.ok(service.salvar(dto));
    }

    @PutMapping("/{id}")
    public ResponseEntity<PerifericoDTO> atualizar(@PathVariable Long id, @RequestBody PerifericoDTO dto) {
        PerifericoDTO atualizado = service.atualizar(id, dto);
        return atualizado != null ? ResponseEntity.ok(atualizado) : ResponseEntity.notFound().build();
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deletar(@PathVariable Long id) {
        service.deletar(id);
        return ResponseEntity.noContent().build();
    }
}