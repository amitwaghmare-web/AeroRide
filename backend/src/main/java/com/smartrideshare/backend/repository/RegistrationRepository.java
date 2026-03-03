package com.smartrideshare.backend.repository;

import com.smartrideshare.backend.model.Registration;
import org.springframework.data.jpa.repository.JpaRepository;

public interface RegistrationRepository extends JpaRepository<Registration, Long> {
}
