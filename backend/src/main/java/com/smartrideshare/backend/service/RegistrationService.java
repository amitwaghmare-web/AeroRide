package com.smartrideshare.backend.service;

import com.smartrideshare.backend.model.Registration;
import com.smartrideshare.backend.model.Admin;
import com.smartrideshare.backend.model.Driver;
import com.smartrideshare.backend.model.Passenger;
import com.smartrideshare.backend.model.User;
import com.smartrideshare.backend.repository.AdminRepository;
import com.smartrideshare.backend.repository.RegistrationRepository;
import com.smartrideshare.backend.repository.UserRepository;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class RegistrationService {

    private final RegistrationRepository registrationRepository;
    private final UserRepository userRepository;
    private final AdminRepository adminRepository;
    private final EmailService emailService;
    private final PasswordEncoder encoder;

    public RegistrationService(RegistrationRepository registrationRepository,
            UserRepository userRepository,
            AdminRepository adminRepository,
            EmailService emailService,
            PasswordEncoder encoder) {
        this.registrationRepository = registrationRepository;
        this.userRepository = userRepository;
        this.adminRepository = adminRepository;
        this.emailService = emailService;
        this.encoder = encoder;
    }

    @Transactional
    public Registration saveRegistration(Registration registration) {
        // Find existing user by email to link the registration
        User user = userRepository.findByEmail(registration.getEmail()).orElse(null);

        if (user == null) {
            String fullName = registration.getFirstName() + " " + registration.getLastName();
            String rawPassword = (registration.getPassword() != null && !registration.getPassword().isEmpty())
                    ? registration.getPassword()
                    : java.util.UUID.randomUUID().toString();

            // Create new User based on userType
            if ("DRIVER".equalsIgnoreCase(registration.getUserType())) {
                Driver driver = new Driver();
                driver.setEmail(registration.getEmail());
                driver.setName(fullName);
                driver.setPhoneNumber(registration.getContactNo());
                driver.setRole(User.Role.DRIVER);
                driver.setStatus(User.Status.PENDING);
                driver.setPassword(encoder.encode(rawPassword));

                // Populate Driver Specific Details
                driver.setLicenseNumber(registration.getLicenseNumber());
                driver.setVehicleMake(registration.getVehicleMake());
                driver.setVehicleModel(registration.getVehicleModel());
                driver.setPlateNumber(registration.getPlateNumber());

                user = userRepository.save(driver);
            } else if ("ADMIN".equalsIgnoreCase(registration.getUserType())) {
                Admin admin = new Admin();
                admin.setEmail(registration.getEmail());
                admin.setName(fullName);
                admin.setPhoneNumber(registration.getContactNo());
                admin.setRole(User.Role.ADMIN);
                admin.setStatus(User.Status.APPROVED);
                admin.setPassword(encoder.encode(rawPassword));
                admin.setDepartment(registration.getDepartment());
                user = userRepository.save(admin);
            } else {
                Passenger passenger = new Passenger();
                passenger.setEmail(registration.getEmail());
                passenger.setName(fullName);
                passenger.setPhoneNumber(registration.getContactNo());
                passenger.setRole(User.Role.PASSENGER);
                passenger.setStatus(User.Status.PENDING);
                passenger.setPassword(encoder.encode(rawPassword));
                user = userRepository.save(passenger);
            }
        }

        user.setProfileComplete(true);
        userRepository.save(user);
        registration.setUser(user);

        // Send Welcome Email with Credentials
        emailService.sendRegistrationEmail(
                registration.getEmail(),
                registration.getFirstName() + " " + registration.getLastName(),
                registration.getPassword(), // Use the password from registration object (raw)
                registration.getUserType());

        return registrationRepository.save(registration);
    }

    public List<Registration> getAllRegistrations() {
        return registrationRepository.findAll();
    }
}
