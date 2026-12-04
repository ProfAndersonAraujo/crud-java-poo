package com.example.crud.model;

import jakarta.persistence.*;

@Entity /*Indica que a classe representa uma tabela */
@Table(name = "usuarios") /*Define o nome da tabela */
public class Usuario {
    
    @Id /*Identifica a chave primária */
    @GeneratedValue(strategy = GenerationType.IDENTITY) /*Gera o ID automaticamente */
    private long id;

    private String nome;

    private String email;

    private String telefone;

    public Usuario(){

    }

    public long getId() {
        return id;
    }

    public void setId(long id) {
        this.id = id;
    }

    public String getNome() {
        return nome;
    }

    public void setNome(String nome) {
        this.nome = nome;
    }

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public String getTelefone() {
        return telefone;
    }

    public void setTelefone(String telefone) {
        this.telefone = telefone;
    }

    
}
