package com.example.computador.service;

import com.example.computador.dto.PerifericoDTO;
import com.example.computador.model.Periferico;
import com.example.computador.repository.PerifericoRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class PerifericoService {

    private final PerifericoRepository repository;

    public PerifericoService(PerifericoRepository repository) {
        this.repository = repository;
    }

    public List<PerifericoDTO> listarTodos() {
        return repository.findAll()
                .stream()
                .map(this::toDTO)
                .collect(Collectors.toList());
    }

    public PerifericoDTO buscarPorId(Long id) {
        return repository.findById(id)
                .map(this::toDTO)
                .orElse(null);
    }

    public PerifericoDTO salvar(PerifericoDTO dto) {
        Periferico periferico = toEntity(dto);
        Periferico salvo = repository.save(periferico);
        return toDTO(salvo);
    }

    public PerifericoDTO atualizar(Long id, PerifericoDTO dto) {
        return repository.findById(id)
                .map(p -> {
                    p.setNome(dto.getNome());
                    Periferico atualizado = repository.save(p);
                    return toDTO(atualizado);
                }).orElse(null);
    }

    public void deletar(Long id) {
        repository.deleteById(id);
    }

    private PerifericoDTO toDTO(Periferico p) {
        return new PerifericoDTO(p.getId(), p.getNome());
    }

    private Periferico toEntity(PerifericoDTO dto) {
        return new Periferico(dto.getId(), dto.getNome());
    }
}