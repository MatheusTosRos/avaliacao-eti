package com.example.computador.dto;

import java.util.List;

public class ComputadorDTO {

    private String nome;
    private String cor;
    private Integer dataFabricacao;
    private List<Long> perifericosIds;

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
    public List<Long> getPerifericosIds() { 
        return perifericosIds; 
    }
    public void setPerifericosIds(List<Long> perifericosIds) { 
        this.perifericosIds = perifericosIds;
    }
}