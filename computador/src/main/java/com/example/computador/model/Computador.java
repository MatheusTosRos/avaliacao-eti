package com.example.computador.model;

import jakarta.persistence.*;
import jdk.jshell.Snippet;
import lombok.*;

@Table(name = "computadores")
@Entity(name = "computadores")
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Computador {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private String nome;
    private String cor;
    private Integer dataFabricacao;

    public Long getId() {
        return id;
    }
    public String getNome() {
        return nome;
    }
    public String getCor() {
        return cor;
    }
    public Integer getDataFabricacao() {
        return dataFabricacao;
    }

    public void setId(Long id) {
        this.id = id;
    }
    public void setNome(String nome) {
        this.nome = nome;
    }
    public void setCor(String cor) {
        this.cor = cor;
    }
    public void setDataFabricacao(Integer dataFabricacao) {
        this.dataFabricacao = dataFabricacao;
    }
}
