package com.example.computador.model;

import jakarta.persistence.*;
import com.fasterxml.jackson.annotation.JsonManagedReference;
import java.util.ArrayList;
import java.util.List;

import org.springframework.web.bind.annotation.*;

@CrossOrigin(origins = "http://localhost:5173")
@RestController
@RequestMapping("/computadores")
@Entity
@Table(name = "computadores")
public class Computador {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String nome;
    private String cor;
    private Integer dataFabricacao;

    @ManyToMany
    @JoinTable(name = "computador_periferico", joinColumns = @JoinColumn(name = "computador_id"), inverseJoinColumns = @JoinColumn(name = "periferico_id"))
    @JsonManagedReference
    private List<Periferico> perifericos = new ArrayList<>();

    public Computador() {}

    public Computador(String nome, String cor, Integer dataFabricacao) {
        this.nome = nome;
        this.cor = cor;
        this.dataFabricacao = dataFabricacao;
    }

    public Long getId() { 
        return id; 
    }
    public void setId(Long id) { 
        this.id = id; 
    }
    public String getNome() { 
        return nome; 
    }
    public void setNome(String nome) { 
        this.nome = nome; 
    }
    public String getCor() { 
        return cor;
    }
    public void setCor(String cor) { 
        this.cor = cor; 
    }
    public Integer getDataFabricacao() { 
        return dataFabricacao; 
    }
    public void setDataFabricacao(Integer dataFabricacao) { 
        this.dataFabricacao = dataFabricacao; 
    }
    public List<Periferico> getPerifericos() { 
        return perifericos;
    }
    public void setPerifericos(List<Periferico> perifericos) { 
        this.perifericos = perifericos; 
    }

    public void addPeriferico(Periferico periferico) {
        if (!perifericos.contains(periferico)) {
            perifericos.add(periferico);
            periferico.getComputadores().add(this);
        }
    }
    public void removePeriferico(Periferico periferico) {
        if (perifericos.contains(periferico)) {
            perifericos.remove(periferico);
            periferico.getComputadores().remove(this);
        }
    }
}