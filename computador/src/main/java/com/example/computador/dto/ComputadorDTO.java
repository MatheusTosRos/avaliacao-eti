package com.example.computador.dto;

import jakarta.persistence.*;
import jdk.jshell.Snippet;
import lombok.*;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class ComputadorDTO {

    @Id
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

    }
}
