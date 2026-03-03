package com.smartrideshare.backend.controller;

import com.smartrideshare.backend.model.Booking;
import com.smartrideshare.backend.model.Payment;
import com.smartrideshare.backend.repository.BookingRepository;
import com.smartrideshare.backend.repository.PaymentRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.Map;
import java.util.UUID;

@RestController
@RequestMapping("/api/payments")
public class PaymentController {

    @Autowired
    private PaymentRepository paymentRepository;

    @Autowired
    private BookingRepository bookingRepository;

    @PostMapping("/process")
    public ResponseEntity<?> processPayment(@RequestBody Map<String, Object> payload) {
        try {
            Long bookingId = Long.parseLong(payload.get("bookingId").toString());
            String method = (String) payload.get("paymentMethod");

            Booking booking = bookingRepository.findById(bookingId)
                    .orElseThrow(() -> new RuntimeException("Booking not found"));

            // Simulated Payment Logic
            // In a real app, you would call a gateway like Stripe or Razorpay here

            Payment payment = new Payment();
            payment.setBooking(booking);
            payment.setAmount(booking.getTrip().getPricePerSeat() * booking.getSeatsBooked());
            payment.setPaymentMethod(method);
            payment.setPaymentTime(LocalDateTime.now());
            payment.setStatus(Payment.PaymentStatus.SUCCESSFUL);
            payment.setTransactionId("TXN-" + UUID.randomUUID().toString().substring(0, 8).toUpperCase());

            paymentRepository.save(payment);

            return ResponseEntity.ok(Map.of(
                    "message", "Payment processed successfully",
                    "transactionId", payment.getTransactionId(),
                    "status", "SUCCESS"));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }

    @GetMapping("/booking/{bookingId}")
    public ResponseEntity<?> getPaymentByBooking(@PathVariable Long bookingId) {
        return paymentRepository.findByBookingId(bookingId)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }
}
