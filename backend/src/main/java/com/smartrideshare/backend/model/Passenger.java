package com.smartrideshare.backend.model;

import jakarta.persistence.Entity;
import jakarta.persistence.Table;

@Entity
@Table(name = "passengers")
public class Passenger extends User {
}
