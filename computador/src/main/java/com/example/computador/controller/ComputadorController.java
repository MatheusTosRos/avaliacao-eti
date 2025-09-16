package com.example.computador.controller;

import com.example.computador.dto.ComputadorDTO;
import com.example.computador.model.Computador;
import com.example.computador.service.ComputadorService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/computadores")
@CrossOrigin(origins = "http://localhost:5173")
public class ComputadorController {

    private final ComputadorService computadorService;

    public ComputadorController(ComputadorService computadorService) {
        this.computadorService = computadorService;
    }

    @GetMapping
    public List<Computador> getAll() {
        return computadorService.getAll();
    }

    @GetMapping("/{id}")
    public Computador getById(@PathVariable Long id) {
        return computadorService.getById(id)
                .orElseThrow(() -> new RuntimeException("Computador não encontrado"));
    }

    @PostMapping
    public Computador create(@RequestBody ComputadorDTO dto) {
        Computador comp = new Computador(dto.getNome(), dto.getCor(), dto.getDataFabricacao());
        return computadorService.create(comp, dto.getPerifericosIds());
    }

    @PutMapping("/{id}")
    public Computador update(@PathVariable Long id, @RequestBody ComputadorDTO dto) {
        Computador comp = new Computador(dto.getNome(), dto.getCor(), dto.getDataFabricacao());
        return computadorService.update(id, comp, dto.getPerifericosIds());
    }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable Long id) {
        computadorService.delete(id);
    }

    @PostMapping("/{computadorId}/perifericos/{perifericoId}")
    public Computador addPeriferico(@PathVariable Long computadorId,
                                    @PathVariable Long perifericoId) {
        return computadorService.addPeriferico(computadorId, perifericoId);
    }

    @DeleteMapping("/{computadorId}/perifericos/{perifericoId}")
    public Computador removePeriferico(@PathVariable Long computadorId,
                                       @PathVariable Long perifericoId) {
        return computadorService.removePeriferico(computadorId, perifericoId);
    }
}