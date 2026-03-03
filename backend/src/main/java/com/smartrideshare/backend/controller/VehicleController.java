package com.smartrideshare.backend.controller;

import com.smartrideshare.backend.model.Driver;
import com.smartrideshare.backend.model.Vehicle;
import com.smartrideshare.backend.repository.DriverRepository;
import com.smartrideshare.backend.repository.VehicleRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/vehicles")
@CrossOrigin(origins = { "http://localhost:5173", "http://localhost:5174" })
public class VehicleController {

    @Autowired
    private VehicleRepository vehicleRepository;

    @Autowired
    private DriverRepository driverRepository;

    @PostMapping
    public ResponseEntity<?> addVehicle(@RequestBody Map<String, Object> payload) {
        try {
            Long driverId = Long.parseLong(payload.get("driverId").toString());
            Driver driver = driverRepository.findById(driverId)
                    .orElseThrow(() -> new RuntimeException("Driver not found"));

            Vehicle vehicle = new Vehicle();
            vehicle.setBrand((String) payload.get("brand"));
            vehicle.setModel((String) payload.get("model"));
            vehicle.setYear((String) payload.get("year"));
            vehicle.setColor((String) payload.get("color"));
            vehicle.setPlateNumber((String) payload.get("plateNumber"));
            vehicle.setRcNumber((String) payload.get("rcNumber"));
            vehicle.setInsuranceNumber((String) payload.get("insuranceNumber"));
            vehicle.setAc(Boolean.parseBoolean(payload.get("isAc").toString()));
            vehicle.setKmDriven((String) payload.get("kmDriven"));
            vehicle.setImages((List<String>) payload.get("images"));
            vehicle.setDriver(driver);

            // Sync with Driver record so Dashboard reflects changes
            driver.setVehicleMake(vehicle.getBrand());
            driver.setVehicleModel(vehicle.getModel());
            driver.setPlateNumber(vehicle.getPlateNumber());
            driver.setLicenseNumber((String) payload.get("licenseNumber"));
            driverRepository.save(driver);

            return ResponseEntity.ok(vehicleRepository.save(vehicle));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }

    @GetMapping("/driver/{driverId}")
    public ResponseEntity<?> getVehiclesByDriver(@PathVariable("driverId") Long driverId) {
        return ResponseEntity.ok(vehicleRepository.findByDriverId(driverId));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteVehicle(@PathVariable("id") Long id) {
        if (vehicleRepository.existsById(id)) {
            vehicleRepository.deleteById(id);
            return ResponseEntity.ok(Map.of("message", "Vehicle deleted successfully"));
        } else {
            return ResponseEntity.notFound().build();
        }
    }
}
