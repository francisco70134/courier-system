package com.rapidocourier.servicio_paquetes.client;

public class ApiResponseCatalogo<T> {

    private boolean success;
    private String message;
    private T data;

    public boolean isSuccess() {
        return success;
    }

    public String getMessage() {
        return message;
    }

    public T getData() {
        return data;
    }
}