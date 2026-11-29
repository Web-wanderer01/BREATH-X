# Testing Strategy & Quality Assurance

### Test Layers
1. **Unit Tests:**
   - Indian NAQI sub-index breakpoint calculation tests (`test_aqi_calc.js`).
   - Route exposure formula validation ($E = \sum C_i \times \Delta t_i$).
   - Grounding data formatter for AI Assistant.
2. **API & Integration Tests:**
   - Endpoint health check (`/health`, `/ready`).
   - Station retrieval & spatial ordering (`/api/v1/air-quality/nearby`).
   - Incident report lifecycle submission & status moderation (`/api/v1/reports`).
   - Fallback offline telemetry verification.
3. **UI / E2E Verification:**
   - Multi-tab navigation (Home, Explore/Map, Routes, Assistant, Reports, Admin).
   - Dynamic AQI category styling & color tokens.
   - Interactive Map rendering with Leaflet marker popups.
   - Route mode toggling (Walk, Bike, Car).
