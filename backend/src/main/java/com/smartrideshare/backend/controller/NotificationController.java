package com.smartrideshare.backend.controller;

import com.smartrideshare.backend.model.Notification;
import com.smartrideshare.backend.model.User;
import com.smartrideshare.backend.repository.NotificationRepository;
import com.smartrideshare.backend.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Map;
import java.util.Optional;

@RestController
@RequestMapping("/api/notifications")
@CrossOrigin(origins = "*")
public class NotificationController {

    @Autowired
    private NotificationRepository notificationRepository;

    @Autowired
    private UserRepository userRepository;

    @GetMapping("/user/{userId}")
    public ResponseEntity<List<Notification>> getUserNotifications(@PathVariable Long userId) {
        List<Notification> notifications = notificationRepository.findByUserIdOrderByCreatedAtDesc(userId);
        return ResponseEntity.ok(notifications);
    }

    @PutMapping("/{id}/read")
    public ResponseEntity<?> markAsRead(@PathVariable Long id) {
        Optional<Notification> opt = notificationRepository.findById(id);
        if (opt.isPresent()) {
            Notification notif = opt.get();
            notif.setRead(true);
            notificationRepository.save(notif);
            return ResponseEntity.ok(Map.of("message", "Marked as read"));
        }
        return ResponseEntity.badRequest().body(Map.of("error", "Notification not found"));
    }

    // Internal API to create notifications (can be used by other controllers or
    // services)
    @PostMapping("/create")
    public ResponseEntity<?> createNotification(@RequestBody Map<String, Object> payload) {
        try {
            Long userId = Long.valueOf(payload.get("userId").toString());
            String message = payload.get("message").toString();
            String type = payload.get("type") != null ? payload.get("type").toString() : "SYSTEM";

            User user = userRepository.findById(userId)
                    .orElseThrow(() -> new RuntimeException("User not found"));

            Notification notif = new Notification();
            notif.setUser(user);
            notif.setMessage(message);
            notif.setType(type);
            notif.setCreatedAt(LocalDateTime.now());

            notificationRepository.save(notif);
            return ResponseEntity.ok(Map.of("message", "Notification created successfully"));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }
}
