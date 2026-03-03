package com.smartrideshare.backend.controller;

import com.smartrideshare.backend.model.User;
import com.smartrideshare.backend.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/users")
@CrossOrigin(origins = { "http://localhost:5173", "http://localhost:5174" })
public class UserController {

    @Autowired
    private UserRepository userRepository;

    @GetMapping
    public List<User> getAllUsers() {
        return userRepository.findAll();
    }

    @GetMapping("/status/{status}")
    public List<User> getUsersByStatus(@PathVariable("status") String status) {
        return userRepository.findByStatus(User.Status.valueOf(status.toUpperCase()));
    }

    @Autowired
    private com.smartrideshare.backend.service.EmailService emailService;

    @Autowired
    private org.springframework.security.crypto.password.PasswordEncoder passwordEncoder;

    @PutMapping("/{id}/status/{status}")
    public ResponseEntity<?> updateUserStatus(@PathVariable("id") Long id, @PathVariable("status") String status) {
        return userRepository.findById(id)
                .map(user -> {
                    User.Status newStatus = User.Status.valueOf(status.toUpperCase());
                    user.setStatus(newStatus);

                    if (newStatus == User.Status.APPROVED) {
                        String tempPassword = java.util.UUID.randomUUID().toString().substring(0, 8);
                        user.setPassword(passwordEncoder.encode(tempPassword));
                        user.setNeedsPasswordReset(true);

                        userRepository.save(user); // Save first to ensure state is persisted
                        emailService.sendCredentials(user.getEmail(), user.getName(), tempPassword);
                    } else {
                        userRepository.save(user);
                    }

                    return ResponseEntity.ok().body("User status updated successfully");
                })
                .orElse(ResponseEntity.notFound().build());
    }
}
