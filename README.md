# AeroRide 🚗

A modern, full-stack ride-sharing application designed to provide seamless and secure transportation experiences. AeroRide connects passengers with drivers through a beautiful, intuitive interface backed by a robust, secure backend.

## 🌟 Features

- **User Authentication:** Secure login and registration for both passengers and drivers using JWT (JSON Web Tokens).
- **Interactive Maps & Routing:** Integrated mapping with Leaflet for real-time routing, source/destination selection, and ride tracking.
- **Ride Management:** Drivers can offer rides; passengers can search, book, and track rides.
- **Payment Integration:** Secure payment flow for passengers to complete ride bookings.
- **Dashboard:** Dedicated dashboards for Passengers, Drivers, and Admins to manage profiles, history, and earnings.
- **Notifications system:** Real-time updates and subtle audio feedback for new alerts.
- **Responsive Design:** A stunning, modern UI built with React and Tailwind CSS that works beautifully on all devices.

## 🛠️ Tech Stack

### Frontend
- **Framework:** React 19 + Vite
- **Styling:** Tailwind CSS + Vanilla CSS (Dynamic and responsive UI)
- **Routing:** React Router DOM
- **Maps:** Leaflet & React-Leaflet
- **Icons:** Lucide React

### Backend
- **Framework:** Java 17, Spring Boot 3 (Spring Web, Spring Data JPA, Spring Security)
- **Database:** MySQL
- **Authentication:** JWT (jjwt)
- **Tooling:** Maven, Lombok

## 🚀 Getting Started

Follow these instructions to set up the project locally on your machine.

### Prerequisites
- [Node.js](https://nodejs.org/) (v18+ recommended)
- [Java Development Kit (JDK) 17](https://www.oracle.com/java/technologies/javase/jdk17-archive-downloads.html)
- [MySQL Server](https://dev.mysql.com/downloads/mysql/)

### 1. Database Setup
Create a new MySQL database for the application:
```sql
CREATE DATABASE aeroride;
```
*(Ensure your Spring Boot `application.properties` corresponds to your local database credentials).*

### 2. Backend Setup
1. Open a terminal and navigate to the backend directory:
   ```bash
   cd backend
   ```
2. Build the Maven project:
   ```bash
   mvn clean install
   ```
3. Run the Spring Boot application:
   ```bash
   mvn spring-boot:run
   ```
   *The backend server will start typically on `http://localhost:8080`.*

### 3. Frontend Setup
1. Open a new terminal and navigate to the frontend directory:
   ```bash
   cd frontend
   ```
2. Install standard dependencies:
   ```bash
   npm install
   ```
3. Start the Vite development server:
   ```bash
   npm run dev
   ```
   *The frontend application will start locally on `http://localhost:5173`.*

## 📂 Project Structure

```text
AeroRide/
├── backend/                  # Java Spring Boot Application
│   ├── src/main/java         # Controllers, Models, Repositories, Services
│   └── pom.xml               # Maven Dependencies
└── frontend/                 # React Frontend Application
    ├── src/
    │   ├── components/       # Reusable UI components
    │   ├── context/          # React Context (Auth)
    │   ├── pages/            # Application Pages (Home, Login, Dashboards)
    │   ├── services/         # API integration layer
    │   └── styles/           # Global and Theme CSS
    ├── package.json          # Node Dependencies
    └── vite.config.js        # Vite Configuration
```

## 🔒 Environment Variables Reference

**Frontend (`frontend/.env`):**
```env
VITE_API_BASE_URL=http://localhost:8080/api
```

**Backend (`backend/src/main/resources/application.properties`):**
```properties
spring.datasource.url=jdbc:mysql://localhost:3306/aeroride
spring.datasource.username=root
spring.datasource.password=your_password
spring.jpa.hibernate.ddl-auto=update
jwt.secret=your_strong_secret_key
```

## 🤝 Contributing
Contributions, issues, and feature requests are welcome!

## 📜 License
This project is licensed under the MIT License.
