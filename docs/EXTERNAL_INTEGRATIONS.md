# External Integrations Architecture

### 1. Central Pollution Control Board (CPCB) / State PCBs
- **Protocol:** REST JSON / Scraper API adapter
- **Parameters:** $\text{PM}_{2.5}$, $\text{PM}_{10}$, $\text{NO}_2$, $\text{SO}_2$, $\text{CO}$, $\text{O}_3$, Ambient Temperature, Relative Humidity.
- **Coverage:** 450+ continuous ambient air quality stations (CAAQMS) across India.
- **Caching Strategy:** 15-minute TTL to match station telemetry publishing intervals.

### 2. OpenAQ v3 API
- **Endpoint:** `https://api.openaq.org/v3`
- **Purpose:** Global reference data, cross-validation of station measurements, international boundary comparisons.
- **Rate Limit Handling:** Exponential backoff with in-memory caching.

### 3. OpenStreetMap / OSRM Routing
- **Purpose:** Isochrone and coordinate path calculation for route exposure comparison.
- **Formula:** Path sampled at waypoint intervals $\Delta t_i$; station nearest-neighbor or IDW spatial interpolation for $C_i$.

### 4. LLM Assistant Integration
- **Grounding Pipeline:**
  1. Retrieve user intent & location context.
  2. Query backend spatial index for latest station measurements.
  3. Formulate structured prompt with strict guardrails: cite timestamps, cite stations, cite AQI scale, provide clear health disclaimer, no diagnostic advice.
