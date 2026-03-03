package com.smartrideshare.backend.controller;

import com.smartrideshare.backend.model.Admin;
import com.smartrideshare.backend.model.Driver;
import com.smartrideshare.backend.model.Passenger;
import com.smartrideshare.backend.dto.JwtResponse;
import com.smartrideshare.backend.service.AuthService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = { "http://localhost:5173", "http://localhost:5174" }) // Allow frontend access
public class AuthController {

    @Autowired
    private AuthService authService;

    @PostMapping("/signup/passenger")
    public ResponseEntity<?> registerPassenger(@RequestBody Passenger passenger) {
        try {
            authService.registerPassenger(passenger);
            return ResponseEntity.ok(Map.of("message", "Passenger registered successfully! Awaiting admin approval."));
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }

    @PostMapping("/signup/driver")
    public ResponseEntity<?> registerDriver(@RequestBody Driver driver) {
        try {
            authService.registerDriver(driver);
            return ResponseEntity.ok(Map.of("message", "Driver registered successfully! Awaiting admin approval."));
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }

    @PostMapping("/signup/admin")
    public ResponseEntity<?> registerAdmin(@RequestBody Admin admin) {
        try {
            authService.registerAdmin(admin);
            return ResponseEntity.ok(Map.of("message", "Admin registered successfully!"));
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }

    @PostMapping("/update-password")
    public ResponseEntity<?> updatePassword(@RequestBody PasswordUpdateRequest request) {
        try {
            authService.updatePassword(request.getEmail(), request.getNewPassword());
            return ResponseEntity.ok(Map.of("message", "Password updated successfully"));
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody Map<String, String> credentials) {
        try {
            JwtResponse jwtResponse = authService.login(credentials.get("email"), credentials.get("password"));
            return ResponseEntity.ok(jwtResponse);
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }
}

class PasswordUpdateRequest {
    private String email;
    private String newPassword;

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public String getNewPassword() {
        return newPassword;
    }

    public void setNewPassword(String newPassword) {
        this.newPassword = newPassword;
    }
}
