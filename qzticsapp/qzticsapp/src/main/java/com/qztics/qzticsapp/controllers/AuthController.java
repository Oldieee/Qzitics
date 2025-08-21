// src/main/java/com/qztics/qzticsapp/controllers/AuthController.java
package com.qztics.qzticsapp.controllers;

import com.qztics.qzticsapp.dto.AuthRequest;
import com.qztics.qzticsapp.dto.AuthResponse;
import com.qztics.qzticsapp.model.Role;
import com.qztics.qzticsapp.model.User;
import com.qztics.qzticsapp.repositories.RoleRepository;
import com.qztics.qzticsapp.repositories.UserRepository;
import com.qztics.qzticsapp.security.JwtUtil;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.annotation.*;

import java.util.HashSet;
import java.util.Optional;
import java.util.Set;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "http://localhost:4200")
public class AuthController {

    @Autowired
    private UserRepository userRepo;

    @Autowired
    private RoleRepository roleRepo;

    @Autowired
    private JwtUtil jwtUtil;

    @Autowired
    private PasswordEncoder passwordEncoder;

    // ------------------------------- REGISTER (cu email) -------------------------------
    @PostMapping("/register")
        public ResponseEntity<?> register(@Validated @RequestBody AuthRequest request) {
        // 1) Verifică unicitatea username și email
        if (userRepo.findByUsername(request.getUsername()).isPresent()) {
            return ResponseEntity
                    .badRequest()
                    .body("Username deja folosit.");
        }
        if (userRepo.findByEmail(request.getEmail()).isPresent()) {
            return ResponseEntity
                    .badRequest()
                    .body("Email deja folosit.");
        }

        // 2) Construiește obiectul User și criptează parola
        User user = new User();
        user.setUsername(request.getUsername());
        user.setEmail(request.getEmail());
        user.setPassword(passwordEncoder.encode(request.getPassword()));

        // 3) Găsește rolul "USER" și asociază-l
        Role userRole = roleRepo.findByName("USER")
                .orElseThrow(() -> new RuntimeException("Rolul USER nu a fost găsit"));
        Set<Role> roles = new HashSet<>();
        roles.add(userRole);
        user.setRoles(roles);

        // 4) Salvează user‐ul în BD
        userRepo.save(user);

        // 5) Creează și returnează JWT
        String token = jwtUtil.generateToken(user);
        return ResponseEntity.ok(new AuthResponse(token));
    }

    // ------------------------------- LOGIN ---------------------------------------------
    @PostMapping("/login")
    public ResponseEntity<?> login(@Validated @RequestBody AuthRequest request) {
        Optional<User> optionalUser = userRepo.findByUsername(request.getUsername());
        if (optionalUser.isPresent()) {
            User user = optionalUser.get();
            // Verifică dacă parola trimisă se potrivește cu cea stocată
            if (passwordEncoder.matches(request.getPassword(), user.getPassword())) {
                String token = jwtUtil.generateToken(user);
                return ResponseEntity.ok(new AuthResponse(token));
            }
        }
        // Dacă credentiale incorecte, returnează 401
        return ResponseEntity.status(401).body("Username sau password invalid.");
    }
}
