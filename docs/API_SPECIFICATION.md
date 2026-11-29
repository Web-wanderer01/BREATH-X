# API Specification & Endpoints Contract

Base URL: `/api/v1`

## Standard Atmospheric & Regulatory Endpoints

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/health` | Server health check and uptime probe |
| `GET` | `/ready` | Database readiness check & station count |
| `GET` | `/api/v1/config/public` | Public client configuration, enabled features |
| `GET` | `/api/v1/air-quality` | Live AQI, meteorology, GRAP stage, cigarette eq, & school advisory (`?city=...&stationId=...`) |
| `GET` | `/api/v1/air-quality/live-fetch` | Real-time GPS coordinates air quality & weather lookup (`?lat=...&lon=...`) |
| `GET` | `/api/v1/air-quality/nearby` | Stations sorted by distance from query `lat`, `lon` |
| `GET` | `/api/v1/air-quality/stations` | All active monitoring stations (Delhi NCR, Mumbai, Bengaluru, Kolkata, Chennai, Hyderabad, Pune) |
| `GET` | `/api/v1/air-quality/history` | Historical 24-hour pollutant time series |
| `GET` | `/api/v1/air-quality/forecast` | 72-hour forecast projection with diurnal inversion modeling |
| `GET` | `/api/v1/air-quality/compare` | Multi-city real-time AQI and primary driver benchmark (`?cities=...`) |
| `GET` | `/api/v1/air-quality/export-csv` | Direct CSV time-series download for pandas/data science (`?stationId=...`) |
| `GET` | `/api/v1/geocode/search` | Open-Meteo & CAAQMS reverse/forward geocoding search (`?q=...`) |
| `GET` | `/api/v1/grap/vehicle-check` | CAQM GRAP legal vehicle plying compliance check (`?fuel=...&norm=...&aqi=...`) |
| `GET` | `/api/v1/air-quality/activity-windows` | 24-hour diurnal scrubber with boundary layer mixing heights |
| `GET` | `/api/v1/air-quality/source-apportionment` | Scientific sector emission breakdown (IIT Kanpur / NEERI / IISc studies) |
| `GET` | `/api/v1/air-quality/sanctuaries` | Verified urban clean air canopies and green oxygen corridors |
| `GET` | `/api/v1/air-quality/thermal-hotspots` | Satellite thermal fire anomaly coordinates (MODIS / SUOMI-NPP) |
| `POST` | `/api/v1/assistant/chat` | AI Copilot query grounded in live sensor measurements & official CAQM norms |
| `POST` | `/api/v1/routes/compare` | Calculate exposure metric $E = \sum (C_i \times \Delta t_i)$ and compare travel routes |
| `GET` | `/api/v1/reports` | Public feed of community pollution incident reports |
| `POST` | `/api/v1/reports` | Submit a new community pollution incident report |
| `PATCH`| `/api/v1/reports/:id/status`| Moderate or update report status (Admin/Official) |
| `POST` | `/api/v1/reports/:id/upvote`| Citizen verification upvoting on community reports |
| `GET` | `/api/v1/notifications` | Active environmental alerts and emergency broadcasts |
| `GET` | `/api/v1/admin/stats` | Aggregator feed latency, station uptime, moderation queue |

## Advanced Environmental Tech & Policy Modules

| Method | Endpoint | Description |
|---|---|---|
| `POST` | `/api/v1/simulation/what-if` | **Policy "What-If" Scenario Simulator**: Computes dynamic airshed mitigation projections across 7 regulatory levers. |
| `POST` | `/api/v1/health/wearable-sync` | **Wearable Minute Ventilation ($V_E$) Exposure Multiplier**: Quantifies aerobic lung ventilation (L/min) and deep alveolar particulate deposition during workouts. |
| `GET` | `/api/v1/health/aqli-calculator` | **Air Quality Life Index (AQLI) Longevity Calculator**: University of Chicago EPIC model computing human life expectancy gained under WHO & NAAQS guidelines. |
| `GET` | `/api/v1/health/bronchial-distress` | **Asthma & COPD Early Warning Bronchial Distress Index**: Multi-pollutant & meteorological airway reactivity index. |
| `GET` | `/api/v1/iot/home-assistant-yaml` | **Home Assistant & Smart Purifier Automation Generator**: Generates syntactically validated `automations.yaml`, CADR recommendations, Apple Shortcuts URL scheme, and REST webhook triggers. |
| `GET` | `/api/v1/biomass/plume-tracker` | **NASA MODIS / VIIRS Stubble Smoke Dispersion Radar**: Real-time satellite thermal anomaly counts, upwind azimuth alignment, transit delay hours, and SAFAR dynamic biomass smoke contribution. |
| `POST` | `/api/v1/reports/generate-legal-notice` | **Statutory Section 19 Air Act 1981 Grievance Generator**: Formats legally binding statutory notices with SHA-256 tamper-evident cryptographic proof stamps. |
| `GET` | `/api/v1/real-estate/breathe-score` | **Real Estate "Breathe Score" Property Evaluator**: Micro-climate 0–100 clean air rating decomposing green canopy buffers, expressway diesel exhaust buffers, and industrial proximities. |
| `GET` | `/api/v1/aviation/flight-radar` | **Flight & Commute Smog/Fog Delay Radar**: Computes Koschmieder optical visibility, Runway Visual Range (RVR), CAT-III ILS aviation operational tiers, delay risks, and highway speed limits. |

## 7 Competition-Winning "Showstopper" Modules

| Method | Endpoint | Description |
|---|---|---|
| `POST` | `/api/v1/vision/analyze-smog` | **SmogCam Optical AI Visibility Estimator**: Computes Koschmieder optical extinction coefficient ($\beta_{ext}$), horizon visibility distance (meters), and predicted ambient $\text{PM}_{2.5}$ using Dark Channel Prior (DCP) computer vision directly from street photos. |
| `POST` | `/api/v1/audio/analyze-respiratory` | **WheezeGuard AI Acoustic Respiratory Cough Analyzer**: Analyzes Web Audio microphone FFT spectrograms in the critical wheeze band (400–1200 Hz) to compute an Airway Obstruction Score (0–100), wheeze frequency peak, and clinical triage directives. |
| `GET` | `/api/v1/bulletin/emergency-script` | **Multilingual Emergency Radio Bulletin Engine**: Generates live official speech scripts in **Hindi** and **English** dynamically combining current AQI, GRAP Stage, stubble smoke contribution, and health advisories. |
| `POST` | `/api/v1/sensors/ingest-diy` | **Decentralized DIY ESP32 Telemetry Ingestion**: Ingests citizen-science IoT node readings, applying laser diode zero-offset hygroscopic growth correction curves. |
| `GET` | `/api/v1/sensors/diy-nodes` | **Live Community DIY Sensor Mesh Feed**: Returns all active citizen-operated low-cost ESP32 nodes with calibrated particulate telemetry. |
| `GET` | `/api/v1/emergency/shelters-oxygen` | **Emergency Oxygen Concentrator & Clean Air Shelter Locator**: Haversine distance-sorted locator for 24x7 pediatric ICUs, subsidized medical oxygen depots, and municipal clean air underground refuges. |
| `POST` | `/api/v1/gamification/miles` | **Clean Air Miles Civic Gamification & Reward Wallet**: Tracks earned miles for choosing clean commute routes, taking the Metro, and reporting open burning, unlocking pharmacy mask discounts and transit credits. |
| `GET` | `/api/v1/gamification/miles` | **Clean Air Miles Status Check**: Retrieves current citizen balance, tier badge, and available reward coupon redemption codes. |
