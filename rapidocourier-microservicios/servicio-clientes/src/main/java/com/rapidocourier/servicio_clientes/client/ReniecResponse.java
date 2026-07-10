package com.rapidocourier.servicio_clientes.client;

import com.fasterxml.jackson.annotation.JsonProperty;

public class ReniecResponse {

    @JsonProperty("first_name")
    private String firstName;

    @JsonProperty("first_last_name")
    private String firstLastName;

    @JsonProperty("second_last_name")
    private String secondLastName;

    public String getFirstName() {
        return firstName;
    }

    public String getFirstLastName() {
        return firstLastName;
    }

    public String getSecondLastName() {
        return secondLastName;
    }

    public String getNombreCompleto() {
        return (firstName + " " + firstLastName + " " + secondLastName).trim();
    }

    public ReniecResponse() {
    }

    public ReniecResponse(String firstName, String firstLastName, String secondLastName) {
        this.firstName = firstName;
        this.firstLastName = firstLastName;
        this.secondLastName = secondLastName;
    }
}