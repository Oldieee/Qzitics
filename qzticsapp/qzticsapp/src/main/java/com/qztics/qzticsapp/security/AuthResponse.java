// src/main/java/com/qztics/qzticsapp/security/AuthResponse.java
package com.qztics.qzticsapp.security;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public class AuthResponse {
    @NotBlank(message = "Username nu poate fi gol")
    private String username;

    @Email(message = "Email invalid")
    @NotBlank(message = "Email nu poate fi gol")
    private String email;

    @NotBlank(message = "Password nu poate fi gol")
    @Size(min = 6, message = "Parola trebuie să aibă cel puțin 6 caractere")
    private String password;

    public AuthResponse() { }

    public AuthResponse(String username, String email, String password) {
        this.username = username;
        this.email = email;
        this.password = password;
    }

    // --- getter‐i și setter‐i ---

    public String getUsername() {
        return username;
    }

    public void setUsername(String username) {
        this.username = username;
    }

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public String getPassword() {
        return password;
    }

    public void setPassword(String password) {
        this.password = password;
    }
}
