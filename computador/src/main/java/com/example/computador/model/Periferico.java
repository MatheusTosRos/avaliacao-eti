package com.example.computador.model;

import jakarta.persistence.*;
import jdk.jshell.Snippet;
import lombok.*;

@Table(name = "perifericos")
@Entity(name = "perifericos")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Periferico {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private String id;
    private String nome;

    public Long getId() {
        return id;
    }
    public String getNome() {
        return nome;
    }

    public void setId(Long id) {
        this.id = id;
    }
    public void setNome(String nome) {
        this.nome = nome;
    }
}
