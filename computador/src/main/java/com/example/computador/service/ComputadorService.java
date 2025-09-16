package com.example.computador.service;

import com.example.computador.model.Computador;
import com.example.computador.model.Periferico;
import com.example.computador.repository.ComputadorRepository;
import com.example.computador.repository.PerifericoRepository;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;
import java.util.Optional;

@Service
public class ComputadorService {

    private final ComputadorRepository computadorRepository;
    private final PerifericoRepository perifericoRepository;

    public ComputadorService(ComputadorRepository computadorRepository,
                             PerifericoRepository perifericoRepository) {
        this.computadorRepository = computadorRepository;
        this.perifericoRepository = perifericoRepository;
    }

    public List<Computador> getAll() {
        return computadorRepository.findAll();
    }

    public Optional<Computador> getById(Long id) {
        return computadorRepository.findById(id);
    }

    public Computador create(Computador computador, List<Long> perifericosIds) {
        if (perifericosIds != null) {
            List<Periferico> perifericos = new ArrayList<>();
            for (Long id : perifericosIds) {
                Periferico p = perifericoRepository.findById(id)
                        .orElseThrow(() -> new RuntimeException("Periférico não encontrado"));
                perifericos.add(p);
            }
            computador.setPerifericos(perifericos);
        }
        return computadorRepository.save(computador);
    }

    public Computador update(Long id, Computador computadorAtualizado, List<Long> perifericosIds) {
        Computador compExistente = computadorRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Computador não encontrado"));

        compExistente.setNome(computadorAtualizado.getNome());
        compExistente.setCor(computadorAtualizado.getCor());
        compExistente.setDataFabricacao(computadorAtualizado.getDataFabricacao());

        if (perifericosIds != null) {
            List<Periferico> perifericos = new ArrayList<>();
            for (Long pid : perifericosIds) {
                Periferico p = perifericoRepository.findById(pid)
                        .orElseThrow(() -> new RuntimeException("Periférico não encontrado"));
                perifericos.add(p);
            }
            compExistente.setPerifericos(perifericos);
        }

        return computadorRepository.save(compExistente);
    }

    public void delete(Long id) {
        computadorRepository.deleteById(id);
    }

    public Computador addPeriferico(Long computadorId, Long perifericoId) {
        Computador comp = computadorRepository.findById(computadorId)
                .orElseThrow(() -> new RuntimeException("Computador não encontrado"));
        Periferico peri = perifericoRepository.findById(perifericoId)
                .orElseThrow(() -> new RuntimeException("Periférico não encontrado"));

        comp.addPeriferico(peri);
        return computadorRepository.save(comp);
    }

    public Computador removePeriferico(Long computadorId, Long perifericoId) {
        Computador comp = computadorRepository.findById(computadorId)
                .orElseThrow(() -> new RuntimeException("Computador não encontrado"));
        Periferico peri = perifericoRepository.findById(perifericoId)
                .orElseThrow(() -> new RuntimeException("Periférico não encontrado"));

        comp.removePeriferico(peri);
        return computadorRepository.save(comp);
    }
}