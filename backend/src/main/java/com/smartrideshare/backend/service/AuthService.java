package com.smartrideshare.backend.service;

import com.smartrideshare.backend.model.Driver;
import com.smartrideshare.backend.model.Passenger;
import com.smartrideshare.backend.model.User;
import com.smartrideshare.backend.repository.AdminRepository;
import com.smartrideshare.backend.repository.DriverRepository;
import com.smartrideshare.backend.repository.PassengerRepository;
import com.smartrideshare.backend.repository.UserRepository;
import com.smartrideshare.backend.model.Admin;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.smartrideshare.backend.dto.JwtResponse;
import com.smartrideshare.backend.security.JwtUtils;
import com.smartrideshare.backend.security.services.UserDetailsImpl;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.crypto.password.PasswordEncoder;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class AuthService {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private PassengerRepository passengerRepository;

    @Autowired
    private DriverRepository driverRepository;

    @Autowired
    private AdminRepository adminRepository;

    @Autowired
    AuthenticationManager authenticationManager;

    @Autowired
    PasswordEncoder encoder;

    @Autowired
    JwtUtils jwtUtils;

    @Autowired
    private EmailService emailService;

    public void registerPassenger(Passenger passenger) {
        if (userRepository.existsByEmail(passenger.getEmail())) {
            throw new RuntimeException("Email already exists");
        }
        passenger.setRole(User.Role.PASSENGER);
        passenger.setStatus(User.Status.PENDING);
        // Use the password provided by the user
        passenger.setPassword(encoder.encode(passenger.getPassword()));
        passengerRepository.save(passenger);
    }

    public void registerDriver(Driver driver) {
        if (userRepository.existsByEmail(driver.getEmail())) {
            throw new RuntimeException("Email already exists");
        }
        driver.setRole(User.Role.DRIVER);
        driver.setStatus(User.Status.PENDING);
        // Use the password provided by the user
        driver.setPassword(encoder.encode(driver.getPassword()));
        driverRepository.save(driver);
    }

    public void registerAdmin(Admin admin) {
        if (userRepository.existsByEmail(admin.getEmail())) {
            throw new RuntimeException("Email already exists");
        }
        admin.setRole(User.Role.ADMIN);
        admin.setStatus(User.Status.APPROVED); // Admin usually doesn't need approval, or can be PENDING
        admin.setPassword(encoder.encode(admin.getPassword()));
        adminRepository.save(admin);
    }

    public void updatePassword(String email, String newPassword) {
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));
        user.setPassword(encoder.encode(newPassword));
        user.setNeedsPasswordReset(false);
        userRepository.save(user);
    }

    public JwtResponse login(String email, String password) {
        Authentication authentication = authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(email, password));

        SecurityContextHolder.getContext().setAuthentication(authentication);
        String jwt = jwtUtils.generateJwtToken(authentication);

        UserDetailsImpl userDetails = (UserDetailsImpl) authentication.getPrincipal();
        List<String> roles = userDetails.getAuthorities().stream()
                .map(item -> item.getAuthority())
                .collect(Collectors.toList());

        User user = userRepository.findByEmail(userDetails.getEmail())
                .orElseThrow(() -> new RuntimeException("User not found"));
        String name = user.getName();

        String licenseNumber = null;
        String vehicleMake = null;
        String vehicleModel = null;
        String plateNumber = null;
        String department = null;

        if (user instanceof Driver) {
            Driver driver = (Driver) user;
            licenseNumber = driver.getLicenseNumber();
            vehicleMake = driver.getVehicleMake();
            vehicleModel = driver.getVehicleModel();
            plateNumber = driver.getPlateNumber();
        } else if (user instanceof Admin) {
            Admin admin = (Admin) user;
            department = admin.getDepartment();
        }

        // Send Login Notification Email
        emailService.sendLoginNotification(user.getEmail(), user.getName());

        return new JwtResponse(jwt,
                userDetails.getId(),
                userDetails.getEmail(),
                roles,
                userDetails.isProfileComplete(),
                userDetails.isNeedsPasswordReset(),
                name,
                licenseNumber,
                vehicleMake,
                vehicleModel,
                plateNumber,
                department);
    }
}
