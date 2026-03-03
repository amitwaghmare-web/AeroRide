package com.smartrideshare.backend.service;

import com.smartrideshare.backend.model.Trip;
import com.smartrideshare.backend.repository.TripRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.time.LocalDate;
import java.util.List;

import org.springframework.transaction.annotation.Transactional;

@Service
@Transactional
public class TripService {

    @Autowired
    private TripRepository tripRepository;

    public Trip createTrip(Trip trip) {
        return tripRepository.save(trip);
    }

    public List<Trip> searchTrips(String source, String destination, String date) {
        if (date != null && !date.isEmpty()) {
            LocalDate localDate = LocalDate.parse(date);
            return tripRepository.findBySourceContainingIgnoreCaseAndDestinationContainingIgnoreCaseAndRideDate(
                    source, destination, localDate);
        } else {
            // If no date provided, search by source and destination only
            return tripRepository.findBySourceContainingIgnoreCaseAndDestinationContainingIgnoreCase(
                    source, destination);
        }
    }

    public List<Trip> getTripsByDriver(Long driverId) {
        return tripRepository.findByDriverId(driverId);
    }

    public Trip getTripById(Long id) {
        return tripRepository.findById(id).orElseThrow(() -> new RuntimeException("Trip not found"));
    }

    public List<Trip> getAllTrips() {
        return tripRepository.findAll();
    }

    public Trip updateTrip(Trip trip) {
        return tripRepository.save(trip);
    }

    public void deleteTrip(Long id) {
        tripRepository.deleteById(id);
    }
}
