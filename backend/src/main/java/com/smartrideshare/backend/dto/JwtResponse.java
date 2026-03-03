package com.smartrideshare.backend.dto;

import java.util.List;

public class JwtResponse {
    private String token;
    private String type = "Bearer";
    private Long id;
    private String email;
    private List<String> roles;
    private boolean isProfileComplete;
    private boolean needsPasswordReset;
    private String name;
    private String licenseNumber;
    private String vehicleMake;
    private String vehicleModel;
    private String plateNumber;
    private String department;

    public JwtResponse(String accessToken, Long id, String email, List<String> roles, boolean isProfileComplete,
            boolean needsPasswordReset, String name, String licenseNumber, String vehicleMake, String vehicleModel,
            String plateNumber, String department) {
        this.token = accessToken;
        this.id = id;
        this.email = email;
        this.roles = roles;
        this.isProfileComplete = isProfileComplete;
        this.needsPasswordReset = needsPasswordReset;
        this.name = name;
        this.licenseNumber = licenseNumber;
        this.vehicleMake = vehicleMake;
        this.vehicleModel = vehicleModel;
        this.plateNumber = plateNumber;
        this.department = department;
    }

    // Getters
    public String getToken() {
        return token;
    }

    public void setToken(String token) {
        this.token = token;
    }

    public String getType() {
        return type;
    }

    public void setType(String type) {
        this.type = type;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public List<String> getRoles() {
        return roles;
    }

    public boolean getIsProfileComplete() {
        return isProfileComplete;
    }

    public boolean isNeedsPasswordReset() {
        return needsPasswordReset;
    }

    public String getName() {
        return name;
    }

    public String getLicenseNumber() {
        return licenseNumber;
    }

    public String getVehicleMake() {
        return vehicleMake;
    }

    public String getVehicleModel() {
        return vehicleModel;
    }

    public String getPlateNumber() {
        return plateNumber;
    }

    public String getDepartment() {
        return department;
    }
}
