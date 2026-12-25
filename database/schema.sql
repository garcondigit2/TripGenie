-- TripGenie initial PostgreSQL schema
-- Week 1 planning baseline. Review before production deployment.

CREATE TABLE users (
    id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    full_name VARCHAR(120) NOT NULL,
    email VARCHAR(255) NOT NULL UNIQUE,
    password_hash TEXT NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE destinations (
    id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    name VARCHAR(160) NOT NULL,
    country VARCHAR(100),
    region VARCHAR(120),
    description TEXT,
    latitude NUMERIC(9,6),
    longitude NUMERIC(9,6),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE trips (
    id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    user_id BIGINT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    destination_id BIGINT REFERENCES destinations(id) ON DELETE SET NULL,
    title VARCHAR(180) NOT NULL,
    origin_city VARCHAR(160),
    destination_name VARCHAR(160) NOT NULL,
    start_date DATE,
    end_date DATE,
    travellers INTEGER NOT NULL DEFAULT 1 CHECK (travellers > 0),
    budget_amount NUMERIC(12,2) CHECK (budget_amount IS NULL OR budget_amount >= 0),
    budget_currency CHAR(3) NOT NULL DEFAULT 'INR',
    travel_style VARCHAR(60),
    interests TEXT[],
    status VARCHAR(30) NOT NULL DEFAULT 'draft',
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    CHECK (end_date IS NULL OR start_date IS NULL OR end_date >= start_date)
);

CREATE TABLE itineraries (
    id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    trip_id BIGINT NOT NULL UNIQUE REFERENCES trips(id) ON DELETE CASCADE,
    generation_status VARCHAR(30) NOT NULL DEFAULT 'draft',
    ai_provider VARCHAR(80),
    model_name VARCHAR(120),
    generated_at TIMESTAMPTZ,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE activities (
    id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    itinerary_id BIGINT NOT NULL REFERENCES itineraries(id) ON DELETE CASCADE,
    day_number INTEGER NOT NULL CHECK (day_number > 0),
    title VARCHAR(180) NOT NULL,
    description TEXT,
    category VARCHAR(80),
    suggested_start_time TIME,
    estimated_cost NUMERIC(12,2) CHECK (estimated_cost IS NULL OR estimated_cost >= 0),
    currency CHAR(3) NOT NULL DEFAULT 'INR',
    location_name VARCHAR(180),
    sort_order INTEGER NOT NULL DEFAULT 0,
    is_completed BOOLEAN NOT NULL DEFAULT FALSE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE budgets (
    id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    trip_id BIGINT NOT NULL UNIQUE REFERENCES trips(id) ON DELETE CASCADE,
    accommodation_estimate NUMERIC(12,2) NOT NULL DEFAULT 0 CHECK (accommodation_estimate >= 0),
    food_estimate NUMERIC(12,2) NOT NULL DEFAULT 0 CHECK (food_estimate >= 0),
    transport_estimate NUMERIC(12,2) NOT NULL DEFAULT 0 CHECK (transport_estimate >= 0),
    activities_estimate NUMERIC(12,2) NOT NULL DEFAULT 0 CHECK (activities_estimate >= 0),
    other_estimate NUMERIC(12,2) NOT NULL DEFAULT 0 CHECK (other_estimate >= 0),
    currency CHAR(3) NOT NULL DEFAULT 'INR',
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE expenses (
    id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    trip_id BIGINT NOT NULL REFERENCES trips(id) ON DELETE CASCADE,
    category VARCHAR(80) NOT NULL,
    description TEXT,
    amount NUMERIC(12,2) NOT NULL CHECK (amount >= 0),
    currency CHAR(3) NOT NULL DEFAULT 'INR',
    spent_at DATE NOT NULL DEFAULT CURRENT_DATE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE reviews (
    id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    user_id BIGINT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    destination_id BIGINT NOT NULL REFERENCES destinations(id) ON DELETE CASCADE,
    rating SMALLINT NOT NULL CHECK (rating BETWEEN 1 AND 5),
    review_text TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE chat_history (
    id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    user_id BIGINT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    trip_id BIGINT REFERENCES trips(id) ON DELETE SET NULL,
    role VARCHAR(20) NOT NULL CHECK (role IN ('user', 'assistant')),
    message TEXT NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE saved_destinations (
    user_id BIGINT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    destination_id BIGINT NOT NULL REFERENCES destinations(id) ON DELETE CASCADE,
    saved_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    PRIMARY KEY (user_id, destination_id)
);

CREATE INDEX idx_trips_user_id ON trips(user_id);
CREATE INDEX idx_activities_itinerary_day ON activities(itinerary_id, day_number, sort_order);
CREATE INDEX idx_expenses_trip_id ON expenses(trip_id);
CREATE INDEX idx_chat_history_user_created ON chat_history(user_id, created_at);
CREATE INDEX idx_reviews_destination_id ON reviews(destination_id);
