# Backend - SmartRideShare

This is a Spring Boot application.

## Prerequisites
- Java 17 or higher
- Maven (or use an IDE with Maven support)
- MySQL Database running on localhost:3306

## Database Setup
1.  Ensure MySQL is running.
2.  Create the database:
    ```sql
    CREATE DATABASE smart_ride_share;
    ```
3.  Update `src/main/resources/application.properties` with your database username and password if different from `root`/`password`.

## How to Run

### Using an IDE (Recommended)
1.  Open this folder (`backend`) in **IntelliJ IDEA** or **Eclipse**.
2.  Import as a Maven project.
3.  Wait for dependencies to download.
4.  Run the `BackendApplication.java` file.

### Using Command Line (Requires Maven installed)
1.  Open a terminal in this folder.
2.  Run:
    ```bash
    mvn spring-boot:run
    ```

The server will start on `http://localhost:8080`.
