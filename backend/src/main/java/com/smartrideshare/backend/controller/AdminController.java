package com.smartrideshare.backend.controller;

import com.smartrideshare.backend.model.User;
import com.smartrideshare.backend.model.Trip;
import com.smartrideshare.backend.model.Payment;
import com.smartrideshare.backend.repository.UserRepository;
import com.smartrideshare.backend.repository.TripRepository;
import com.smartrideshare.backend.repository.RegistrationRepository;
import com.smartrideshare.backend.repository.PaymentRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/admin")
@CrossOrigin(origins = "*")
public class AdminController {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private TripRepository tripRepository;

    @Autowired
    private RegistrationRepository registrationRepository;

    @Autowired
    private PaymentRepository paymentRepository;

    @GetMapping("/stats")
    public ResponseEntity<?> getStats() {
        Map<String, Object> stats = new HashMap<>();
        stats.put("totalUsers", userRepository.count());
        stats.put("totalTrips", tripRepository.count());
        stats.put("pendingRegistrations", registrationRepository.count());

        List<Payment> allPayments = paymentRepository.findAll();
        stats.put("totalPayments", allPayments.size());

        double totalRevenue = allPayments.stream()
                .filter(p -> p.getStatus() == Payment.PaymentStatus.SUCCESSFUL)
                .mapToDouble(Payment::getAmount)
                .sum();
        stats.put("totalRevenue", totalRevenue);

        // For live system status
        stats.put("systemStatus", "Online");

        long activeDrivers = userRepository.findAll().stream()
                .filter(u -> u.getRole() == User.Role.DRIVER && u.getStatus() == User.Status.APPROVED)
                .count();
        stats.put("activeDrivers", activeDrivers);

        return ResponseEntity.ok(stats);
    }

    @GetMapping("/users")
    public ResponseEntity<List<User>> getAllUsers() {
        return ResponseEntity.ok(userRepository.findAll());
    }

    @PutMapping("/users/{id}/status")
    public ResponseEntity<?> updateUserStatus(@PathVariable Long id, @RequestBody Map<String, String> payload) {
        User user = userRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("User not found"));

        String statusStr = payload.get("status");
        try {
            user.setStatus(User.Status.valueOf(statusStr.toUpperCase()));
            userRepository.save(user);
            return ResponseEntity.ok(Map.of("message", "User status updated to " + statusStr));
        } catch (IllegalArgumentException e) {
            return ResponseEntity.badRequest().body(Map.of("error", "Invalid status: " + statusStr));
        }
    }

    @DeleteMapping("/users/{id}")
    public ResponseEntity<?> deleteUser(@PathVariable Long id) {
        userRepository.deleteById(id);
        return ResponseEntity.ok(Map.of("message", "User deleted successfully"));
    }

    @GetMapping("/trips")
    public ResponseEntity<List<Trip>> getAllTrips() {
        return ResponseEntity.ok(tripRepository.findAll());
    }

    @GetMapping("/payments")
    public ResponseEntity<List<Payment>> getAllPayments() {
        return ResponseEntity.ok(paymentRepository.findAll());
    }
}
