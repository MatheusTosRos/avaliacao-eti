package com.example.computador.model;

import jakarta.persistence.*;
import com.fasterxml.jackson.annotation.JsonBackReference;
import java.util.ArrayList;
import java.util.List;
import org.springframework.web.bind.annotation.*;

@CrossOrigin(origins = "http://localhost:5173")
@RestController
@RequestMapping("/perifericos")
@Entity
@Table(name = "perifericos")
public class Periferico {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String nome;

    @ManyToMany(mappedBy = "perifericos")
    @JsonBackReference
    private List<Computador> computadores = new ArrayList<>();

    public Periferico() {}

    public Periferico(Long id, String nome) {
        this.id = id;
        this.nome = nome;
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
    public List<Computador> getComputadores() { 
        return computadores; 
    }
    public void setComputadores(List<Computador> computadores) {
        this.computadores = computadores; 
    }
}