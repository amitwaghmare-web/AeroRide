package com.smartrideshare.backend.config;

import com.smartrideshare.backend.model.Admin;
import com.smartrideshare.backend.model.User;
import com.smartrideshare.backend.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

@Component
public class DataInitializer implements CommandLineRunner {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Override
    public void run(String... args) throws Exception {
        // Check if admin already exists
        if (!userRepository.existsByEmail("admin@smartrideshare.com")) {
            Admin admin = new Admin();
            admin.setEmail("admin@smartrideshare.com");
            admin.setPassword(passwordEncoder.encode("admin123")); // Default password
            admin.setRole(User.Role.ADMIN);
            admin.setStatus(User.Status.APPROVED);
            admin.setProfileComplete(true);
            admin.setName("System Admin");
            admin.setDepartment("IT");

            userRepository.save(admin);
            System.out.println("Default Admin user created: admin@smartrideshare.com / admin123");
        }
    }
}
