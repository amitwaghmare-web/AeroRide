package com.smartrideshare.backend.controller;

import com.smartrideshare.backend.model.Registration;
import com.smartrideshare.backend.service.RegistrationService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/registration")
@CrossOrigin(origins = { "http://localhost:5173", "http://localhost:5174" }) // Allow frontend access
public class RegistrationController {

    @Autowired
    private RegistrationService registrationService;

    @PostMapping
    public ResponseEntity<Registration> submitRegistration(@RequestBody Registration registration) {
        return ResponseEntity.ok(registrationService.saveRegistration(registration));
    }

    @GetMapping
    public ResponseEntity<List<Registration>> getAllRegistrations() {
        return ResponseEntity.ok(registrationService.getAllRegistrations());
    }
}
