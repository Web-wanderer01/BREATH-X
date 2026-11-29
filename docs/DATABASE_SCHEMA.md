# Database Schema Specification

```sql
-- Profiles & Users
CREATE TABLE profiles (
    id TEXT PRIMARY KEY,
    display_name TEXT NOT NULL,
    email TEXT UNIQUE,
    preferred_language TEXT DEFAULT 'en',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- User Preferences & Vulnerability Flags
CREATE TABLE user_preferences (
    user_id TEXT PRIMARY KEY REFERENCES profiles(id) ON DELETE CASCADE,
    preferred_theme TEXT DEFAULT 'dark',
    notification_enabled BOOLEAN DEFAULT TRUE,
    aqi_alert_threshold INTEGER DEFAULT 200,
    travel_mode TEXT DEFAULT 'walking',
    health_sensitivity TEXT DEFAULT 'general', -- 'asthma', 'elderly', 'child', 'athlete'
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Monitoring Stations
CREATE TABLE monitoring_stations (
    id TEXT PRIMARY KEY,
    provider TEXT NOT NULL, -- 'CPCB', 'DPCC', 'OpenAQ', 'Internal'
    provider_station_id TEXT,
    station_name TEXT NOT NULL,
    latitude REAL NOT NULL,
    longitude REAL NOT NULL,
    city TEXT NOT NULL,
    state TEXT,
    country_code TEXT DEFAULT 'IN',
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Air Quality Readings
CREATE TABLE air_quality_readings (
    id TEXT PRIMARY KEY,
    station_id TEXT REFERENCES monitoring_stations(id),
    pollutant TEXT NOT NULL, -- 'pm25', 'pm10', 'no2', 'so2', 'co', 'o3'
    value REAL NOT NULL,
    unit TEXT NOT NULL, -- 'µg/m³', 'mg/m³'
    observed_at TIMESTAMP WITH TIME ZONE NOT NULL,
    received_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Calculated AQI Summaries
CREATE TABLE aqi_summaries (
    id TEXT PRIMARY KEY,
    station_id TEXT REFERENCES monitoring_stations(id),
    aqi_value INTEGER NOT NULL,
    aqi_scale TEXT DEFAULT 'IND_NAQI', -- 'IND_NAQI' or 'US_AQI'
    category TEXT NOT NULL, -- 'Good', 'Satisfactory', 'Moderate', 'Poor', 'Very Poor', 'Severe'
    primary_pollutant TEXT NOT NULL,
    calculated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Community Incident Reports
CREATE TABLE community_reports (
    id TEXT PRIMARY KEY,
    user_id TEXT REFERENCES profiles(id),
    category TEXT NOT NULL, -- 'garbage_burning', 'construction_dust', 'industrial_smoke', 'vehicle_emissions'
    description TEXT,
    latitude REAL NOT NULL,
    longitude REAL NOT NULL,
    location_name TEXT NOT NULL,
    image_url TEXT,
    urgency TEXT DEFAULT 'medium', -- 'low', 'medium', 'high', 'critical'
    status TEXT DEFAULT 'submitted', -- 'submitted', 'under_review', 'referred_to_authority', 'resolved'
    moderation_notes TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);
```
