package com.smartrideshare.backend.repository;

import com.smartrideshare.backend.model.Passenger;
import org.springframework.data.jpa.repository.JpaRepository;

public interface PassengerRepository extends JpaRepository<Passenger, Long> {
}
