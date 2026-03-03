package com.smartrideshare.backend.repository;

import com.smartrideshare.backend.model.Trip;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.time.LocalDate;
import java.util.List;

@Repository
public interface TripRepository extends JpaRepository<Trip, Long> {
    List<Trip> findBySourceContainingIgnoreCaseAndDestinationContainingIgnoreCaseAndRideDate(
            String source, String destination, LocalDate rideDate);

    List<Trip> findBySourceContainingIgnoreCaseAndDestinationContainingIgnoreCase(
            String source, String destination);

    List<Trip> findByDriverId(Long driverId);
}
