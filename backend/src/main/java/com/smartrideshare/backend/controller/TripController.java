package com.smartrideshare.backend.controller;

import com.smartrideshare.backend.model.Booking; // Import Booking
import com.smartrideshare.backend.model.Trip;
import com.smartrideshare.backend.model.User;
import com.smartrideshare.backend.service.TripService;
import com.smartrideshare.backend.repository.UserRepository;
import com.smartrideshare.backend.repository.BookingRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/trips")
public class TripController {

    @Autowired
    private TripService tripService;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private BookingRepository bookingRepository; // Inject BookingRepository

    @GetMapping
    public ResponseEntity<List<Trip>> getAllTrips() {
        return ResponseEntity.ok(tripService.getAllTrips());
    }

    @PostMapping
    public ResponseEntity<?> createTrip(@RequestBody Map<String, Object> payload) {
        System.out.println("Received createTrip payload: " + payload);
        try {
            Trip trip = new Trip();

            String source = (String) payload.get("source");
            String destination = (String) payload.get("destination");
            String rideDateStr = (String) payload.get("rideDate");
            String rideTimeStr = (String) payload.get("rideTime");
            Object seatsObj = payload.get("availableSeats");
            Object priceObj = payload.get("price");
            Object driverIdObj = payload.get("driverId");

            if (isEmpty(source))
                return error("Source is required");
            if (isEmpty(destination))
                return error("Destination is required");
            if (isEmpty(rideDateStr))
                return error("Date is required");
            if (isEmpty(rideTimeStr))
                return error("Time is required");
            if (seatsObj == null || isEmpty(seatsObj.toString()))
                return error("Available seats are required");
            if (priceObj == null || isEmpty(priceObj.toString()))
                return error("Price is required");
            if (driverIdObj == null || isEmpty(driverIdObj.toString()))
                return error("Driver ID is missing. Are you logged in?");

            trip.setSource(source);
            trip.setDestination(destination);

            try {
                trip.setRideDate(java.time.LocalDate.parse(rideDateStr));
            } catch (Exception e) {
                return error("Invalid date format: " + rideDateStr);
            }

            try {
                if (rideTimeStr.length() == 5)
                    rideTimeStr += ":00";
                trip.setRideTime(java.time.LocalTime.parse(rideTimeStr));
            } catch (Exception e) {
                return error("Invalid time format: " + rideTimeStr);
            }

            try {
                int availSeats = Integer.parseInt(seatsObj.toString());
                trip.setAvailableSeats(availSeats);
                trip.setTotalSeats(availSeats);
            } catch (Exception e) {
                return error("Invalid number for seats: " + seatsObj);
            }

            try {
                trip.setPricePerSeat(Double.parseDouble(priceObj.toString()));
            } catch (Exception e) {
                return error("Invalid price: " + priceObj);
            }

            trip.setBoardingPoints((String) payload.getOrDefault("boardingPoints", ""));
            trip.setDroppingPoints((String) payload.getOrDefault("droppingPoints", ""));

            Long driverId;
            try {
                driverId = Double.valueOf(driverIdObj.toString()).longValue();
            } catch (Exception e) {
                return error("Invalid user ID");
            }

            User driver = userRepository.findById(driverId)
                    .orElseThrow(() -> new RuntimeException("Driver not found in database"));
            trip.setDriver(driver);

            return ResponseEntity.ok(tripService.createTrip(trip));
        } catch (org.springframework.dao.DataAccessException e) {
            e.printStackTrace();
            return error("Database error: " + e.getMostSpecificCause().getMessage());
        } catch (Exception e) {
            e.printStackTrace();
            return error("Unexpected error: " + e.getMessage());
        }
    }

    private boolean isEmpty(String str) {
        return str == null || str.trim().isEmpty();
    }

    private ResponseEntity<?> error(String message) {
        return ResponseEntity.badRequest().body(Map.of("error", message));
    }

    @GetMapping("/search")
    public ResponseEntity<?> searchTrips(
            @RequestParam(value = "source", required = false) String source,
            @RequestParam(value = "destination", required = false) String destination,
            @RequestParam(value = "date", required = false) String date) {
        try {
            List<Trip> trips = tripService.searchTrips(
                    source != null ? source : "",
                    destination != null ? destination : "",
                    date);
            return ResponseEntity.ok(trips);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("error", "Search failed: " + e.getMessage()));
        }
    }

    @GetMapping("/driver/{driverId}")
    public ResponseEntity<?> getTripsByDriver(@PathVariable("driverId") Long driverId) {
        try {
            return ResponseEntity.ok(tripService.getTripsByDriver(driverId));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }

    @PostMapping("/{id}/book")
    public ResponseEntity<?> bookTrip(@PathVariable("id") Long id, @RequestBody Map<String, Object> payload) {
        try {
            int seatsToBook = Integer.parseInt(payload.getOrDefault("seats", 1).toString());
            Long passengerId = Long.parseLong(payload.get("passengerId").toString()); // Expect passengerId in payload

            Trip trip = tripService.getTripById(id);
            if (trip.getAvailableSeats() < seatsToBook) {
                return ResponseEntity.badRequest().body(Map.of("error", "Not enough seats available"));
            }

            User bookingUser = userRepository.findById(passengerId)
                    .orElseThrow(() -> new RuntimeException("User not found"));

            // Create Booking
            Booking booking = new Booking();
            booking.setTrip(trip);
            booking.setPassenger(bookingUser);
            booking.setSeatsBooked(seatsToBook);
            booking.setStatus(Booking.BookingStatus.CONFIRMED);
            booking.setBookingTime(LocalDateTime.now());
            bookingRepository.save(booking);

            // Update Trip seats
            trip.setAvailableSeats(trip.getAvailableSeats() - seatsToBook);
            tripService.updateTrip(trip);

            return ResponseEntity
                    .ok(Map.of("message", "Booking successful", "bookingId", booking.getId(), "remainingSeats",
                            trip.getAvailableSeats()));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteTrip(@PathVariable("id") Long id) {
        try {
            tripService.deleteTrip(id);
            return ResponseEntity.ok(Map.of("message", "Trip deleted successfully"));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }

    @PutMapping("/{id}")
    public ResponseEntity<?> updateTripData(@PathVariable("id") Long id, @RequestBody Map<String, Object> payload) {
        try {
            Trip trip = tripService.getTripById(id);
            if (payload.containsKey("source"))
                trip.setSource((String) payload.get("source"));
            if (payload.containsKey("destination"))
                trip.setDestination((String) payload.get("destination"));
            if (payload.containsKey("availableSeats"))
                trip.setAvailableSeats(Integer.parseInt(payload.get("availableSeats").toString()));
            if (payload.containsKey("price"))
                trip.setPricePerSeat(Double.parseDouble(payload.get("price").toString()));

            tripService.updateTrip(trip);
            return ResponseEntity.ok(trip);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }

    // New Endpoint to get passenger bookings
    @GetMapping("/passenger/{passengerId}/bookings")
    public ResponseEntity<?> getPassengerBookings(@PathVariable("passengerId") Long passengerId) {
        try {
            List<Booking> bookings = bookingRepository.findByPassengerId(passengerId);
            return ResponseEntity.ok(bookings);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }
}
