# System Architecture Document

```mermaid
flowchart TD
    Client["Client Devices (Mobile Expo / Web Portal)"] -->|HTTPS / REST API| Gateway["API Gateway / Node & FastAPI Engine"]
    
    subgraph Core Services
        Gateway --> Auth["Authentication & User Profile (JWT/Sessions)"]
        Gateway --> AQIService["Air Quality Aggregator & Normalizer"]
        Gateway --> RouteEngine["Exposure & Route Comparison Engine"]
        Gateway --> AIAssistant["Grounded AI Copilot Service"]
        Gateway --> CommunityService["Community Incident Reporting & Moderation"]
        Gateway --> AlertService["Threshold & Push Notification Engine"]
    end
    
    subgraph Data Layer
        AQIService --> Cache["In-Memory & Redis Cache"]
        AQIService --> PostGIS[("PostgreSQL + PostGIS / SQLite DB")]
        CommunityService --> ObjectStorage["Media & Image Store"]
        RouteEngine --> OSM["OpenStreetMap / OSRM Graph"]
    end
    
    subgraph External Providers
        AQIService -.-> CPCB["CPCB / DPCC Data Feeds"]
        AQIService -.-> OpenAQ["OpenAQ v3 API"]
        AQIService -.-> Weather["OpenWeather / IMD Weather Feeds"]
        AIAssistant -.-> LLM["Gemini / Cloud AI Engine"]
    end
```

### Modular Components
1. **Frontend Layer**: Dual-mode UI supporting full Desktop Responsive view and high-fidelity Mobile Simulation (Expo/React Native layout) with tab navigation:
   - `Home`: Real-time city AQI, gauge meter, pollutant cards, health advisories, 24h trend chart.
   - `Explore`: Interactive Leaflet map, station markers, live telemetry popups, city search.
   - `Routes`: Start/Destination navigation, Walking/Cycling/Driving modes, Clean vs. Fast exposure comparison.
   - `Assistant`: Conversational AI chat with grounded telemetry answers and health disclaimers.
   - `Reports`: Community incident reporting with image upload, location picker, status tracking.
   - `Admin / Profile`: Sensor feed status, moderation queue, user preference configuration.

2. **Backend REST API**:
   - Built with high-throughput async handlers.
   - Standardized error envelopes, CORS protection, and input sanitization.
   - Native integration with real public air quality feeds with graceful offline fallback.
