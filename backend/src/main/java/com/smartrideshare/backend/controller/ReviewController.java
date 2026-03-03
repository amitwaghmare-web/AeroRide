package com.smartrideshare.backend.controller;

import com.smartrideshare.backend.model.Review;
import com.smartrideshare.backend.model.Trip;
import com.smartrideshare.backend.model.User;
import com.smartrideshare.backend.repository.ReviewRepository;
import com.smartrideshare.backend.repository.TripRepository;
import com.smartrideshare.backend.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/reviews")
@CrossOrigin(origins = "*")
public class ReviewController {

    @Autowired
    private ReviewRepository reviewRepository;

    @Autowired
    private TripRepository tripRepository;

    @Autowired
    private UserRepository userRepository;

    @PostMapping
    public ResponseEntity<?> addReview(@RequestBody Map<String, Object> payload) {
        try {
            Long tripId = Long.valueOf(payload.get("tripId").toString());
            Long reviewerId = Long.valueOf(payload.get("reviewerId").toString());
            Long revieweeId = Long.valueOf(payload.get("revieweeId").toString());
            int rating = Integer.parseInt(payload.get("rating").toString());
            String comment = payload.getOrDefault("comment", "").toString();

            Trip trip = tripRepository.findById(tripId)
                    .orElseThrow(() -> new RuntimeException("Trip not found"));
            User reviewer = userRepository.findById(reviewerId)
                    .orElseThrow(() -> new RuntimeException("Reviewer not found"));
            User reviewee = userRepository.findById(revieweeId)
                    .orElseThrow(() -> new RuntimeException("Reviewee not found"));

            Review review = new Review();
            review.setTrip(trip);
            review.setReviewer(reviewer);
            review.setReviewee(reviewee);
            review.setRating(rating);
            review.setComment(comment);
            review.setCreatedAt(LocalDateTime.now());

            reviewRepository.save(review);
            return ResponseEntity.ok(Map.of("message", "Review added successfully"));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }

    @GetMapping("/trip/{tripId}")
    public ResponseEntity<List<Review>> getReviewsByTrip(@PathVariable Long tripId) {
        return ResponseEntity.ok(reviewRepository.findByTripId(tripId));
    }

    @GetMapping("/user/{userId}")
    public ResponseEntity<List<Review>> getReviewsByUser(@PathVariable Long userId) {
        return ResponseEntity.ok(reviewRepository.findByRevieweeId(userId));
    }
}
