# Database Design

## Overview
This document outlines the SQLite database schema for the customer support bot, based on the requirements from the LangChain tutorial and extended for production use. The schema supports flights, hotels, car rentals, excursions, user management, and chat sessions.

## Database Schema

### Core Business Tables

#### 1. Users Table
Manages customer accounts and authentication.

```sql
CREATE TABLE users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    passenger_id VARCHAR(50) UNIQUE NOT NULL,  -- Business identifier (e.g., "3442 587242")
    email VARCHAR(255) UNIQUE NOT NULL,
    first_name VARCHAR(100) NOT NULL,
    last_name VARCHAR(100) NOT NULL,
    phone VARCHAR(20),
    date_of_birth DATE,
    nationality VARCHAR(3),  -- ISO country code
    frequent_flyer_number VARCHAR(50),
    password_hash VARCHAR(255) NOT NULL,
    is_active BOOLEAN DEFAULT TRUE,
    email_verified BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_users_passenger_id ON users(passenger_id);
CREATE INDEX idx_users_email ON users(email);
```

#### 2. Flights Table
Core flight information from the tutorial, enhanced for production.

```sql
CREATE TABLE flights (
    flight_id INTEGER PRIMARY KEY,
    flight_no VARCHAR(10) NOT NULL,  -- e.g., "LX0112"
    departure_airport VARCHAR(3) NOT NULL,  -- IATA airport code
    arrival_airport VARCHAR(3) NOT NULL,    -- IATA airport code
    scheduled_departure TIMESTAMP NOT NULL,
    scheduled_arrival TIMESTAMP NOT NULL,
    actual_departure TIMESTAMP,
    actual_arrival TIMESTAMP,
    aircraft_code VARCHAR(10),
    status VARCHAR(20) DEFAULT 'Scheduled',  -- Scheduled, Delayed, Cancelled, Completed
    base_price DECIMAL(10, 2) NOT NULL,
    available_seats INTEGER DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_flights_route ON flights(departure_airport, arrival_airport);
CREATE INDEX idx_flights_departure ON flights(scheduled_departure);
CREATE INDEX idx_flights_status ON flights(status);
```

#### 3. Tickets Table
Customer flight bookings from the tutorial.

```sql
CREATE TABLE tickets (
    ticket_no VARCHAR(20) PRIMARY KEY,  -- e.g., "7240005432906569"
    book_ref VARCHAR(10) NOT NULL,      -- Booking reference
    passenger_id VARCHAR(50) NOT NULL,  -- References users.passenger_id
    passenger_name VARCHAR(255) NOT NULL,
    contact_info JSONB,  -- Phone, email for this booking
    total_amount DECIMAL(10, 2) NOT NULL,
    booking_status VARCHAR(20) DEFAULT 'Active',  -- Active, Cancelled, Completed
    booked_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    
    FOREIGN KEY (passenger_id) REFERENCES users(passenger_id)
);

CREATE INDEX idx_tickets_passenger ON tickets(passenger_id);
CREATE INDEX idx_tickets_book_ref ON tickets(book_ref);
```

#### 4. Ticket Flights Table
Links tickets to specific flights (many-to-many relationship).

```sql
CREATE TABLE ticket_flights (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    ticket_no VARCHAR(20) NOT NULL,
    flight_id INTEGER NOT NULL,
    fare_conditions VARCHAR(20) NOT NULL,  -- Economy, Business, First
    amount DECIMAL(10, 2) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    
    FOREIGN KEY (ticket_no) REFERENCES tickets(ticket_no) ON DELETE CASCADE,
    FOREIGN KEY (flight_id) REFERENCES flights(flight_id),
    UNIQUE(ticket_no, flight_id)
);

CREATE INDEX idx_ticket_flights_ticket ON ticket_flights(ticket_no);
CREATE INDEX idx_ticket_flights_flight ON ticket_flights(flight_id);
```

#### 5. Boarding Passes Table
Seat assignments for flights.

```sql
CREATE TABLE boarding_passes (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    ticket_no VARCHAR(20) NOT NULL,
    flight_id INTEGER NOT NULL,
    seat_no VARCHAR(4) NOT NULL,  -- e.g., "18E"
    boarding_time TIMESTAMP,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    
    FOREIGN KEY (ticket_no) REFERENCES tickets(ticket_no) ON DELETE CASCADE,
    FOREIGN KEY (flight_id) REFERENCES flights(flight_id),
    UNIQUE(flight_id, seat_no),  -- One seat per flight
    UNIQUE(ticket_no, flight_id)  -- One boarding pass per ticket per flight
);
```

#### 6. Hotels Table
Hotel accommodation options.

```sql
CREATE TABLE hotels (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name VARCHAR(255) NOT NULL,
    location VARCHAR(255) NOT NULL,  -- City or area
    address TEXT,
    price_tier VARCHAR(50) NOT NULL,  -- Midscale, Upper Midscale, Upscale, Luxury
    star_rating INTEGER CHECK (star_rating BETWEEN 1 AND 5),
    amenities JSONB,  -- WiFi, Pool, Gym, etc.
    contact_info JSONB,  -- Phone, email, website
    base_price_per_night DECIMAL(10, 2),
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_hotels_location ON hotels(location);
CREATE INDEX idx_hotels_price_tier ON hotels(price_tier);
CREATE INDEX idx_hotels_active ON hotels(is_active);
```

#### 7. Hotel Bookings Table
Hotel reservations made through the system.

```sql
CREATE TABLE hotel_bookings (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    booking_reference VARCHAR(20) UNIQUE NOT NULL,
    hotel_id INTEGER NOT NULL,
    passenger_id VARCHAR(50) NOT NULL,
    checkin_date DATE NOT NULL,
    checkout_date DATE NOT NULL,
    room_type VARCHAR(50),
    number_of_rooms INTEGER DEFAULT 1,
    number_of_guests INTEGER DEFAULT 1,
    total_amount DECIMAL(10, 2) NOT NULL,
    special_requests TEXT,
    booking_status VARCHAR(20) DEFAULT 'Confirmed',  -- Confirmed, Cancelled, Completed
    booked_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    
    FOREIGN KEY (hotel_id) REFERENCES hotels(id),
    FOREIGN KEY (passenger_id) REFERENCES users(passenger_id),
    CHECK (checkout_date > checkin_date)
);

CREATE INDEX idx_hotel_bookings_passenger ON hotel_bookings(passenger_id);
CREATE INDEX idx_hotel_bookings_hotel ON hotel_bookings(hotel_id);
CREATE INDEX idx_hotel_bookings_dates ON hotel_bookings(checkin_date, checkout_date);
```

#### 8. Car Rentals Table
Car rental inventory and options.

```sql
CREATE TABLE car_rentals (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name VARCHAR(255) NOT NULL,  -- Rental company name
    location VARCHAR(255) NOT NULL,
    price_tier VARCHAR(50) NOT NULL,  -- Economy, Midsize, Premium, Luxury
    vehicle_category VARCHAR(50),  -- Compact, Mid-size, SUV, etc.
    vehicle_features JSONB,  -- Automatic, GPS, etc.
    pickup_locations JSONB,  -- Available pickup points
    daily_rate DECIMAL(10, 2) NOT NULL,
    deposit_required DECIMAL(10, 2),
    mileage_policy VARCHAR(100),  -- Unlimited, Per mile, etc.
    is_available BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_car_rentals_location ON car_rentals(location);
CREATE INDEX idx_car_rentals_price_tier ON car_rentals(price_tier);
CREATE INDEX idx_car_rentals_available ON car_rentals(is_available);
```

#### 9. Car Rental Bookings Table
Car rental reservations.

```sql
CREATE TABLE car_rental_bookings (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    booking_reference VARCHAR(20) UNIQUE NOT NULL,
    rental_id INTEGER NOT NULL,
    passenger_id VARCHAR(50) NOT NULL,
    pickup_date DATE NOT NULL,
    return_date DATE NOT NULL,
    pickup_location VARCHAR(255) NOT NULL,
    return_location VARCHAR(255) NOT NULL,
    driver_info JSONB,  -- License info, additional drivers
    insurance_options JSONB,
    total_amount DECIMAL(10, 2) NOT NULL,
    booking_status VARCHAR(20) DEFAULT 'Reserved',  -- Reserved, Active, Returned, Cancelled
    booked_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    
    FOREIGN KEY (rental_id) REFERENCES car_rentals(id),
    FOREIGN KEY (passenger_id) REFERENCES users(passenger_id),
    CHECK (return_date >= pickup_date)
);

CREATE INDEX idx_car_bookings_passenger ON car_rental_bookings(passenger_id);
CREATE INDEX idx_car_bookings_rental ON car_rental_bookings(rental_id);
CREATE INDEX idx_car_bookings_dates ON car_rental_bookings(pickup_date, return_date);
```

#### 10. Trip Recommendations Table
Activities and excursions from the tutorial.

```sql
CREATE TABLE trip_recommendations (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name VARCHAR(255) NOT NULL,
    location VARCHAR(255) NOT NULL,
    keywords TEXT,  -- Searchable tags
    description TEXT,
    details TEXT,
    category VARCHAR(100),  -- Museum, Adventure, Cultural, etc.
    duration_hours INTEGER,
    price_per_person DECIMAL(10, 2),
    min_participants INTEGER DEFAULT 1,
    max_participants INTEGER,
    age_restrictions VARCHAR(100),
    includes JSONB,  -- What's included in the price
    excludes JSONB,  -- What's not included
    meeting_point VARCHAR(255),
    availability_schedule JSONB,  -- Days/times available
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_trip_recommendations_location ON trip_recommendations(location);
CREATE INDEX idx_trip_recommendations_category ON trip_recommendations(category);
CREATE INDEX idx_trip_recommendations_active ON trip_recommendations(is_active);
CREATE INDEX idx_trip_recommendations_keywords ON trip_recommendations(keywords);
```

#### 11. Excursion Bookings Table
Booked activities and tours.

```sql
CREATE TABLE excursion_bookings (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    booking_reference VARCHAR(20) UNIQUE NOT NULL,
    recommendation_id INTEGER NOT NULL,
    passenger_id VARCHAR(50) NOT NULL,
    booking_date DATE NOT NULL,
    booking_time TIME,
    number_of_participants INTEGER NOT NULL,
    participant_details JSONB,  -- Names, ages, special requirements
    total_amount DECIMAL(10, 2) NOT NULL,
    special_requests TEXT,
    booking_status VARCHAR(20) DEFAULT 'Confirmed',  -- Confirmed, Cancelled, Completed
    booked_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    
    FOREIGN KEY (recommendation_id) REFERENCES trip_recommendations(id),
    FOREIGN KEY (passenger_id) REFERENCES users(passenger_id)
);

CREATE INDEX idx_excursion_bookings_passenger ON excursion_bookings(passenger_id);
CREATE INDEX idx_excursion_bookings_recommendation ON excursion_bookings(recommendation_id);
CREATE INDEX idx_excursion_bookings_date ON excursion_bookings(booking_date);
```

### System Tables

#### 12. Chat Sessions Table
Tracks conversation sessions with the bot.

```sql
CREATE TABLE chat_sessions (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    session_id VARCHAR(50) UNIQUE NOT NULL,
    passenger_id VARCHAR(50),
    started_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    ended_at TIMESTAMP,
    session_data JSONB,  -- Graph state and context
    is_active BOOLEAN DEFAULT TRUE,
    
    FOREIGN KEY (passenger_id) REFERENCES users(passenger_id)
);

CREATE INDEX idx_chat_sessions_passenger ON chat_sessions(passenger_id);
CREATE INDEX idx_chat_sessions_active ON chat_sessions(is_active);
```

#### 13. Chat Messages Table
Individual messages in chat sessions.

```sql
CREATE TABLE chat_messages (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    session_id VARCHAR(50) NOT NULL,
    message_type VARCHAR(20) NOT NULL,  -- user, assistant, system, tool
    content TEXT NOT NULL,
    metadata JSONB,  -- Tool calls, timestamps, etc.
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    
    FOREIGN KEY (session_id) REFERENCES chat_sessions(session_id)
);

CREATE INDEX idx_chat_messages_session ON chat_messages(session_id);
CREATE INDEX idx_chat_messages_type ON chat_messages(message_type);
CREATE INDEX idx_chat_messages_created ON chat_messages(created_at);
```

#### 14. Company Policies Table
Stores company policies and FAQs for lookup.

```sql
CREATE TABLE company_policies (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title VARCHAR(255) NOT NULL,
    category VARCHAR(100) NOT NULL,  -- Booking, Cancellation, Baggage, etc.
    content TEXT NOT NULL,
    keywords TEXT,  -- For search
    effective_date DATE NOT NULL,
    expiry_date DATE,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_policies_category ON company_policies(category);
CREATE INDEX idx_policies_active ON company_policies(is_active);
CREATE INDEX idx_policies_keywords ON company_policies(keywords);
```

#### 15. Audit Log Table
Tracks all sensitive operations for compliance.

```sql
CREATE TABLE audit_log (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    session_id VARCHAR(50),
    passenger_id VARCHAR(50),
    action VARCHAR(100) NOT NULL,  -- book_flight, cancel_hotel, etc.
    entity_type VARCHAR(50) NOT NULL,  -- ticket, hotel_booking, etc.
    entity_id VARCHAR(50) NOT NULL,
    old_values JSONB,
    new_values JSONB,
    performed_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    ip_address VARCHAR(45),
    user_agent TEXT,
    
    FOREIGN KEY (session_id) REFERENCES chat_sessions(session_id),
    FOREIGN KEY (passenger_id) REFERENCES users(passenger_id)
);

CREATE INDEX idx_audit_log_passenger ON audit_log(passenger_id);
CREATE INDEX idx_audit_log_action ON audit_log(action);
CREATE INDEX idx_audit_log_performed ON audit_log(performed_at);
```

## Data Relationships

### Primary Relationships
1. **Users** (1) → **Tickets** (many) via `passenger_id`
2. **Tickets** (1) → **Ticket Flights** (many) via `ticket_no`
3. **Flights** (1) → **Ticket Flights** (many) via `flight_id`
4. **Users** (1) → **Hotel Bookings** (many) via `passenger_id`
5. **Hotels** (1) → **Hotel Bookings** (many) via `hotel_id`
6. **Users** (1) → **Car Rental Bookings** (many) via `passenger_id`
7. **Car Rentals** (1) → **Car Rental Bookings** (many) via `rental_id`
8. **Users** (1) → **Excursion Bookings** (many) via `passenger_id`
9. **Trip Recommendations** (1) → **Excursion Bookings** (many) via `recommendation_id`

### Session Management
1. **Users** (1) → **Chat Sessions** (many) via `passenger_id`
2. **Chat Sessions** (1) → **Chat Messages** (many) via `session_id`

## Sample Data Population

### Development Seed Data
Based on the tutorial's sample data with enhancements:

```sql
-- Sample users
INSERT INTO users (passenger_id, email, first_name, last_name, password_hash) VALUES
('3442 587242', 'john.doe@email.com', 'John', 'Doe', '$2b$12$...'),
('1234 567890', 'jane.smith@email.com', 'Jane', 'Smith', '$2b$12$...');

-- Sample flights (from tutorial)
INSERT INTO flights (flight_id, flight_no, departure_airport, arrival_airport, 
                    scheduled_departure, scheduled_arrival, base_price) VALUES
(19250, 'LX0112', 'CDG', 'BSL', '2024-04-30 12:09:03', '2024-04-30 13:39:03', 375.00),
(19251, 'LX0112', 'CDG', 'BSL', '2024-05-07 12:09:03', '2024-05-07 13:39:03', 375.00);

-- Sample hotels
INSERT INTO hotels (name, location, price_tier, star_rating, base_price_per_night) VALUES
('Hilton Basel', 'Basel', 'Luxury', 5, 250.00),
('Holiday Inn Basel', 'Basel', 'Upper Midscale', 4, 120.00),
('Hyatt Regency Basel', 'Basel', 'Upper Upscale', 5, 200.00);

-- Sample policies
INSERT INTO company_policies (title, category, content, keywords) VALUES
('Flight Change Policy', 'Booking', 'Flight changes are permitted up to 3 hours before departure...', 'change,modify,reschedule');
```

## Migration Strategy

### Version Control
- Use Alembic for schema migrations
- Semantic versioning for schema changes
- Rollback capabilities for failed migrations

### Data Migration Scripts
```sql
-- Example migration: Add new column
ALTER TABLE users ADD COLUMN preferred_language VARCHAR(5) DEFAULT 'en';

-- Example migration: Create new index
CREATE INDEX idx_users_language ON users(preferred_language);
```

## Performance Considerations

### Indexing Strategy
- Primary keys on all ID columns
- Foreign key indexes for join performance
- Composite indexes for common query patterns
- Full-text search indexes for content fields

### Query Optimization
- Use EXPLAIN QUERY PLAN for complex queries
- Implement query result caching
- Consider read replicas for reporting queries
- Archive old data to maintain performance

### Scalability Planning
- Monitor table sizes and query performance
- Plan for PostgreSQL migration when needed
- Consider partitioning strategies for large tables
- Implement connection pooling

This database design provides a solid foundation for the customer support bot while maintaining flexibility for future enhancements and scalability requirements.