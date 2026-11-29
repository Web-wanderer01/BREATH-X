# 🌫️ BREATHE-X: Intelligent Urban Air Quality Intelligence & Civic Defense Platform

[![Platform Version](https://img.shields.io/badge/version-v4.0.0--enterprise-blue.svg)](https://github.com/Web-wanderer01/BREATH-X)
[![API Tests](https://img.shields.io/badge/API%20Tests-31%2F31%20Passing-brightgreen.svg)](https://github.com/Web-wanderer01/BREATH-X)
[![Dependencies](https://img.shields.io/badge/dependencies-0%20external-success.svg)](https://github.com/Web-wanderer01/BREATH-X)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Target](https://img.shields.io/badge/Region-Delhi%20NCR%20%7C%20Global%20Megacities-orange.svg)](https://github.com/Web-wanderer01/BREATH-X)

> **Know Your Air. Protect Your Health. Breathe Smarter.**  
> BREATHE-X is a unified, real-time urban air quality defense platform that converts complex atmospheric physics and sensor streams into actionable personal health, clean-air navigation, acoustic medical triage, and grassroots civic action.

---

## 📑 Table of Contents

- [Overview](#-overview)
- [System Architecture](#-system-architecture)
- [7 Competition-Winning Innovations](#-7-competition-winning-innovations)
- [Comprehensive Platform Features](#-comprehensive-platform-features)
- [Interactive 13-Tab Navigation Matrix](#-interactive-13-tab-navigation-matrix)
- [Scientific & Mathematical Formulations](#-scientific--mathematical-formulations)
- [Hardware & IoT Community Mesh](#-hardware--iot-community-mesh)
- [Complete 31 REST API Endpoints](#-complete-31-rest-api-endpoints)
- [Quick Start & Installation](#-quick-start--installation)
- [Running Automated Tests](#-running-automated-tests)
- [Docker Deployment](#-docker-deployment)
- [Repository Structure](#-repository-structure)
- [License](#-license)

---

## 🌍 Overview

Severe air pollution across the Indo-Gangetic Plains and global megacities frequently exceeds $400+\text{ AQI}$, stripping up to 12 years from citizen life expectancy. Yet, public response has historically been crippled by:
1. **Static & Delayed Portals:** Legacy government dashboards only report yesterday's ambient averages.
2. **Prohibitive Hardware Costs:** Commercial monitors cost ₹25,000+ ($300+), leaving rural communities and peri-urban slums without monitoring.
3. **Lack of Actionable Micro-Exposure Guidance:** Standard apps present passive numbers without showing how to commute safely or reduce inhaled particulate dose.
4. **Zero Edge AI Diagnostic Triage:** Asthmatic and COPD patients lack instant screening tools during dangerous inversion episodes.

**BREATHE-X solves this end-to-end.** Powered by pure native Node.js (zero heavy framework dependencies) and in-browser Edge AI, BREATHE-X delivers microsecond telemetry, optical particulate estimation, acoustic respiratory triage, and an open-hardware community mesh.

---

## 🏗️ System Architecture

```mermaid
flowchart TD
    subgraph Data & Sensation Layer
        A1[25 Regional CAAQMS Stations\nCPCB / DPCC / OpenAQ / WAQI]
        A2[SmogCam Optical AI\nDark Channel Prior & Koschmieder Law]
        A3[WheezeGuard Acoustic AI\nWeb Audio API 2048-bin FFT Spectrogram]
        A4[DIY ESP32 Community Mesh\nPlantower PMS5003 + DHT22 Laser Calibration]
    end

    subgraph Backend Core Engine [Node.js Native REST Gateway]
        B1[NAQI & Multi-Pollutant Engine\nPM2.5, PM10, NO2, SO2, CO, O3]
        B2[Micro-Exposure Dose Calculator\nMinute Ventilation VE Model]
        B3[Clean Route Optimization Engine\nGreen Corridor vs Highway Comparison]
        B4[CAQM GRAP Policy Simulation Lab\nOdd-Even, Biomass & Construction Controls]
        B5[Statutory Legal Notice Generator\nSection 19 Air Act 1981 + SHA-256 Proof]
    end

    subgraph Frontend Application Layer [Vanilla ES6+ Reactive Client]
        C1[Live Geospatial Leaflet Map]
        C2[Multilingual Synthetic Emergency Bulletin\nHindi & English EAS Chimes]
        C3[Printable Clean-Air Breathe-Tag\nQR-Verified Door Badge]
        C4[Emergency Oxygen & Shelter Finder\nPediatric ICUs & Depots]
        C5[Clean Air Miles Civic Gamification\nReward Wallet & Vouchers]
    end

    A1 & A2 & A3 & A4 --> B1 & B2 & B3 & B4 & B5
    B1 & B2 & B3 & B4 & B5 --> C1 & C2 & C3 & C4 & C5
```

---

## 🌟 7 Competition-Winning Innovations

### 1. 📷 SmogCam Optical AI Visibility & $\text{PM}_{2.5}$ Estimator
- **Edge Computer Vision:** Implements He et al.'s **Dark Channel Prior (DCP)** algorithm and **Koschmieder's Optical Extinction Law** directly within client-side HTML5 Canvas.
- **Physical Derivation:** Automatically calculates minimum dark channel pixel intensity $J^{dark}(x)$, estimates atmospheric light $A$, transmission map $t(x)$, extinction coefficient $\beta_{ext}$, and correlates aerosol light-scattering directly to ambient $\text{PM}_{2.5}$ concentration ($\mu g/m^3$).
- **Zero Cloud GPU Footprint:** Allows any smartphone camera or webcam to function as an ambient particulate monitor without cloud inference costs.

### 2. 🫁 WheezeGuard AI Acoustic Respiratory Analyzer
- **Real-Time Spectrogram:** Utilizes the browser's Web Audio API to run a 2048-bin Fast Fourier Transform (FFT) directly on the device microphone.
- **Bronchial Wheeze Isolation:** Isolates adventitious musical wheeze harmonics (400–1200 Hz) from normal vesicular lung sounds (100–300 Hz).
- **Clinical Triage Index:** Detects crackle transients and calculates spectral entropy to compute a **0–100 Airway Obstruction Rating**, providing instant triage for asthmatic and COPD distress.

### 3. 📻 Multilingual Synthetic Emergency Broadcast Bulletin
- **Acoustic Chime Warning:** Generates standardized Emergency Alert System (EAS) two-tone acoustic chimes ($853\text{ Hz} + 960\text{ Hz}$) via dual Web Audio oscillators.
- **Voice Synthesis:** Synthesizes broadcast-grade voice alerts in both **Hindi** and **English** using native speech synthesis paired with an animated soundwave bar visualizer.

### 4. ⚡ ₹1,200 ($15) ESP32 Open-Hardware Community Mesh
- **Grassroots Monitoring:** Complete circuit schematics, wiring diagrams, and Bill of Materials using widely available components (ESP32, Plantower PMS5003, DHT22).
- **Hygroscopic Zero-Offset Swelling Calibration:** Corrects the well-known laser particle overcounting flaw caused by water droplet condensation during winter radiation fog:
  $$\text{PM}_{2.5,\text{calibrated}} = \frac{\text{PM}_{2.5,\text{raw}}}{1 + 0.28 \times (\text{RH}/100)^2}$$
- **Firmware Generator:** Generates turnkey Arduino C++ code with automated Wi-Fi provisioning and authenticated JSON telemetry streaming.

### 5. 🏷️ Printable Clean Air "Breathe-Tag" QR Badge Generator
- **Commercial & Institutional Verification:** Generates high-contrast printable window/door certificates for kindergartens, cafes, gyms, and coworking spaces.
- **Differential IAQ Proof:** Real-time calculation of indoor vs. outdoor particulate differential ($\Delta \text{PM}_{2.5}$), proving true HEPA air filtration performance with a scannable verification QR code.

### 6. 🏥 Emergency Oxygen Depot & Clean Air Shelter Locator
- **Geospatial Proximity Routing:** Haversine distance-sorted index of 24x7 Pediatric ICUs, subsidized Red Cross oxygen cylinder refill banks, and municipal clean-air public shelters with instant click-to-call.

### 7. 🎁 Clean Air Miles Civic Gamification & Reward Wallet
- **Civic Incentives:** Awards civic tokens for walking clean routes, taking the Metro, submitting verified open-burning reports, and keeping community nodes active.
- **Redemption Store:** Redeem points for Metro card top-ups, N95 masks, and HEPA filter replacement vouchers.

---

## 🚀 Comprehensive Platform Features

- **25 Station Real-Time Mesh:** Sub-index calculation across CPCB, DPCC, MPCB, and OpenAQ stations with 15-minute TTL caching.
- **Clean Route Navigation Engine:** Evaluates travel paths (Walking 🚶, Cycling 🚴, Driving 🚗) comparing the Clean Air Green Corridor vs. Fastest Highway Route, calculating inhaled particulate reduction (up to 40%+ saved).
- **Grounded AI Copilot:** Conversational environmental advisor grounded in live CAAQMS sensor telemetry, rejecting hallucinations and citing official WHO thresholds.
- **72-Hour Diurnal Forecast:** Multi-variate atmospheric gradient model capturing morning inversion traps, afternoon solar dispersion, and commuter surges.
- **CAQM GRAP Policy Simulation Lab:** Real-time "What-If" simulator modeling the impact of GRAP Stage I–IV interventions (odd-even, construction bans, diesel truck curbs, cloud seeding).
- **Statutory Legal Notice Generator:** One-click legal petition generator under Section 19 of The Air (Prevention and Control of Pollution) Act, 1981, with cryptographic SHA-256 tamper-proof timestamps.
- **Real Estate Breathe Score:** 0–100 clean air index for residential properties based on 3-year baseline AQI, green canopy buffer, and highway distance.
- **Home Assistant Smart Purifier YAML:** Generates customized automation YAML for IoT air purifiers based on room dimensions, ACH (air changes per hour), and CADR ($m^3/h$).
- **Aviation Smog Runway Visual Range (RVR):** Calculates runway visibility and flight delay probability at Indira Gandhi International Airport (DEL/VIDP) under CAT I, II, IIIa, and IIIb conditions.
- **Biomass Plume Satellite Tracker:** Live tracking of crop stubble burning hotspots across Punjab and Haryana, calculating wind vector transit time and smoke contribution.

---

## 🧭 Interactive 13-Tab Navigation Matrix

| Tab ID | Tab Name | Functionality & Target User |
| :--- | :--- | :--- |
| `home` | **Dashboard** | City overview, AQI gauge, emergency bulletin, pollutant cards, AQLI life impact, oxygen locator, miles wallet. |
| `explore` | **Explore Map** | Interactive Leaflet geospatial map with 25 station markers, color-coded risk rings, and live popups. |
| `routes` | **Clean Routes** | Micro-exposure route planner comparing clean corridors against congested highways across transit modes. |
| `iaq` | **Purifier & IAQ** | Indoor CADR calculator, ACH requirements, and downloadable Home Assistant YAML configurations. |
| `exposure` | **Dose Tracker** | Inhaled particulate dose calculator based on heart rate, minute ventilation ($V_E$), and cigarette equivalence. |
| `assistant` | **AI Copilot** | Grounded environmental health chat assistant backed by live CAAQMS telemetry. |
| `reports` | **Citizen Reports** | Community crowdsourced reporting for garbage fires, industrial emissions, and construction dust. |
| `simulator` | **Policy Lab** | Interactive CAQM GRAP policy lab simulating the atmospheric impact of environmental curbs. |
| `realestate` | **Breathe Score** | Hyperlocal 0–100 clean-air grading for residential colonies and property buyers. |
| `smogcam` | **SmogCam AI** | Computer vision optical haze analysis, visibility prediction, and $\text{PM}_{2.5}$ estimation from camera feeds. |
| `audioai` | **WheezeGuard** | Audio acoustic microphone analyzer with real-time FFT spectrogram and bronchial obstruction score. |
| `hardware` | **DIY IoT Mesh** | Circuit schematics, BOM, Arduino C++ firmware generator, and printable Breathe-Tag door badge. |
| `admin` | **Admin & Feeds** | System telemetry, aggregator latency diagnostics, and community moderation tools. |

---

## 📐 Scientific & Mathematical Formulations

### 1. Koschmieder's Optical Extinction Law
$$\text{Visual Range } (V) = \frac{-\ln(C)}{\beta_{ext}} = \frac{3.912}{\beta_{ext}}$$
Where $C = 0.05$ represents the human eye contrast threshold, and $\beta_{ext}$ is the atmospheric extinction coefficient.

### 2. Dark Channel Prior (DCP)
$$J^{dark}(x) = \min_{y \in \Omega(x)} \left( \min_{c \in \{r, g, b\}} I^c(y) \right)$$
In haze-free outdoor regions, low-intensity dark channel values tend toward zero. The transmission map is computed as:
$$\tilde{t}(x) = 1 - \omega \min_{c} \left( \frac{I^c(y)}{A^c} \right)$$

### 3. Laser Particulate Hygroscopic Calibration
$$\text{PM}_{2.5,\text{calibrated}} = \frac{\text{PM}_{2.5,\text{raw}}}{1 + 0.28 \times (\text{RH}/100)^2}$$

### 4. Minute Ventilation Inhaled Particulate Dose
$$\text{Dose } (\mu g) = \sum_{i} \left( C_i \times \Delta t_i \times V_E \right)$$
Where $V_E$ is the minute ventilation volume ($L/\text{min}$) parameterized by physical exertion (resting: $6\text{ L/min}$, walking: $20\text{ L/min}$, running/cycling: $60-80\text{ L/min}$). Cigarette equivalence is derived using the Berkeley Earth metric ($22 \mu g/m^3 \text{ inhaled over 24h } \approx 1\text{ cigarette}$).

### 5. University of Chicago AQLI Life Expectancy Loss
$$\Delta \text{Lifespan (Years)} = (\text{PM}_{2.5,\text{ambient}} - \text{PM}_{2.5,\text{WHO}}) \times 0.098$$
Where $\text{PM}_{2.5,\text{WHO}} = 5 \mu g/m^3$.

---

## 🛠️ Hardware & IoT Community Mesh

### ₹1,200 ($15) Open-Hardware Bill of Materials

| Component | Part Description | Est. Cost (INR) | Est. Cost (USD) | Purpose |
| :--- | :--- | :--- | :--- | :--- |
| **Microcontroller** | ESP32 Wi-Fi + BLE DevKit V1 | ₹350 | $4.20 | Processing, calibration & REST JSON streaming |
| **Particulate Sensor** | Plantower PMS5003 / SDS011 | ₹650 | $7.80 | Laser scattering particulate counter ($\text{PM}_{1.0}, \text{PM}_{2.5}, \text{PM}_{10}$) |
| **Climate Sensor** | DHT22 / AHT10 | ₹120 | $1.44 | Relative humidity & temperature monitoring |
| **Power Supply** | 5V 1A Micro-USB / Phone Charger | ₹80 | $0.96 | Standard continuous power |
| **Enclosure** | Weatherproof PVC junction box | ₹50 | $0.60 | Ingress protection for outdoor deployment |
| **Total** | | **₹1,250** | **~$15.00** | Complete citizen air station |

---

## 📡 Complete 31 REST API Endpoints

All endpoints are implemented in pure native Node.js and verified with automated test suites:

| # | HTTP Method | Endpoint | Description |
|---|---|---|---|
| 1 | `GET` | `/health` | Server uptime and health probe |
| 2 | `GET` | `/ready` | Database & station memory readiness check |
| 3 | `GET` | `/api/v1/air-quality` | Latest composite NAQI and pollutant breakdown |
| 4 | `GET` | `/api/v1/air-quality/stations` | List of 25 regulatory monitoring stations |
| 5 | `GET` | `/api/v1/air-quality/nearby` | Spatial Haversine search for nearest stations |
| 6 | `GET` | `/api/v1/air-quality/forecast` | 72-hour diurnal forecast model |
| 7 | `POST` | `/api/v1/routes/compare` | Multi-modal clean route exposure comparison |
| 8 | `POST` | `/api/v1/assistant/chat` | Grounded AI copilot conversational assistant |
| 9 | `GET` | `/api/v1/reports` | Feed of citizen pollution incident reports |
| 10 | `POST` | `/api/v1/reports` | Submit a new citizen pollution report with GPS & photo |
| 11 | `PATCH` | `/api/v1/reports/:id/status`| Update report moderation lifecycle status |
| 12 | `GET` | `/api/v1/admin/stats` | System telemetry, aggregator latency, queue metrics |
| 13 | `GET` | `/api/v1/geocode/search` | Hyperlocal geocoding across Delhi NCR & metros |
| 14 | `GET` | `/api/v1/air-quality/compare` | Comparative AQI matrix across Indian metros |
| 15 | `GET` | `/api/v1/grap/vehicle-check` | CAQM GRAP vehicle fuel & BS-norm restriction checker |
| 16 | `GET` | `/api/v1/air-quality/export-csv`| Instant CSV export of station data |
| 17 | `POST` | `/api/v1/simulation/what-if` | Interactive policy lab simulating GRAP curbs |
| 18 | `POST` | `/api/v1/health/wearable-sync`| Heart rate & minute ventilation inhaled dose model |
| 19 | `GET` | `/api/v1/health/aqli-calculator`| University of Chicago life expectancy loss calculator |
| 20 | `GET` | `/api/v1/health/bronchial-distress`| Bronchial distress index based on pollutant mixture |
| 21 | `GET` | `/api/v1/iot/home-assistant-yaml`| Automated Smart Purifier Home Assistant YAML |
| 22 | `GET` | `/api/v1/biomass/plume-tracker`| NASA FIRMS stubble burning plume transit model |
| 23 | `POST` | `/api/v1/reports/generate-legal-notice`| Section 19 Air Act 1981 statutory notice generator |
| 24 | `GET` | `/api/v1/real-estate/breathe-score`| Hyperlocal residential property Breathe Score |
| 25 | `GET` | `/api/v1/aviation/flight-radar`| IGI Airport Runway Visual Range (RVR) delay radar |
| 26 | `POST` | `/api/v1/vision/analyze-smog` | SmogCam Dark Channel Prior optical haze analyzer |
| 27 | `POST` | `/api/v1/audio/analyze-respiratory`| WheezeGuard acoustic wheeze & crackle analyzer |
| 28 | `GET` | `/api/v1/bulletin/emergency-script`| Multilingual EAS emergency broadcast script |
| 29 | `POST` | `/api/v1/sensors/ingest-diy` | Ingestion pipeline for citizen ESP32 nodes |
| 30 | `GET` | `/api/v1/emergency/shelters-oxygen`| Geotagged oxygen bank & clean air shelter locator |
| 31 | `POST` | `/api/v1/gamification/miles` | Clean Air Miles civic wallet balance & rewards |

---

## ⚡ Quick Start & Installation

### 1. Prerequisites
- **Node.js**: v18.0.0 or later (Tested on Node v20+ and v24+)
- **Zero External npm Dependencies Required!** The entire server runs on Node.js standard modules (`http`, `fs`, `path`, `crypto`, `url`).

### 2. Clone the Repository
```bash
git clone https://github.com/Web-wanderer01/BREATH-X.git
cd BREATH-X
```

### 3. Start the Server
```bash
node backend/server.js
```
The server will boot instantly on port 3000:
```
=====================================================
  BREATHE-X Intelligent Air Quality Platform v4.0.0
  Server running at: http://localhost:3000/
  Total API Endpoints: 31 REST Routes
  Environment: production-ready
=====================================================
```

### 4. Launch the Web Application
Open your browser and navigate to:
```
http://localhost:3000/
```

---

## 🧪 Running Automated Tests

Run the complete 31-endpoint integration test suite:
```bash
# Verify all 31 endpoints (ensure server is running on port 3000)
node tests/test_api.js
```

Run NAQI calculation and sub-index unit tests:
```bash
node tests/test_aqi_calc.js
```

Output:
```
▶ Running BREATHE-X Full Integration Tests (31 Endpoints)...
  ✓ 1. GET /health: status 200, result: healthy
  ✓ 2. GET /ready: status 200, loaded 25 stations
  ...
  ✓ 31. POST /api/v1/gamification/miles: Balance = 390 Miles, Tier = Silver Shield
=======================================================
  ALL 31 ENDPOINTS FULLY VERIFIED & 100% OPERATIONAL!  
=======================================================
```

---

## 🌐 Vercel Serverless & Cloud Deployment

BREATHE-X is pre-configured for one-click **Vercel** deployment with zero-config `@vercel/node` serverless functions and edge static file caching:

1. Import `https://github.com/Web-wanderer01/BREATH-X.git` into your [Vercel Dashboard](https://vercel.com).
2. Framework Preset: **Other** (Root directory: `./`).
3. Deploy! Vercel serves the high-performance UI from `public/` globally and routes all 31 REST API endpoints through `api/index.js`.

---

## 🐳 Docker Deployment

Run BREATHE-X in an isolated container:

```bash
# Build the Docker image
docker build -f docker/Dockerfile -t breathe-x .

# Run the container
docker run -d -p 3000:3000 --name breathe-x-app breathe-x
```

Or deploy using Docker Compose:
```bash
docker-compose up -d
```

---

## 📂 Repository Structure

```
BREATH-X/
├── backend/
│   └── server.js               # Core REST API engine (31 endpoints, zero npm deps)
├── data/
│   └── reports.json            # Persistent citizen incident reporting store
├── docs/
│   ├── API_SPECIFICATION.md    # Detailed REST endpoint documentation
│   ├── ARCHITECTURE.md         # System design & component interaction
│   ├── DATABASE_SCHEMA.md      # Data entity definitions & relationships
│   ├── DEPLOYMENT.md           # Cloud & production deployment runbook
│   ├── EXTERNAL_INTEGRATIONS.md# CPCB, OpenAQ, WAQI, NASA FIRMS integration
│   ├── PITCH_DECK.md           # 3-minute hackathon pitch deck & demo guide
│   ├── PROJECT_OVERVIEW.md     # Vision, user personas, & feature hierarchy
│   ├── ROADMAP.md              # Long-term feature roadmap
│   ├── SECURITY.md             # Security policy, rate limiting, sanitization
│   └── TESTING.md              # Test strategy and test execution instructions
├── public/
│   ├── css/
│   │   └── style.css           # High-performance custom responsive theme
│   ├── js/
│   │   └── app.js              # Client-side reactivity, Web Audio FFT, DCP vision
│   ├── index.html              # 13-tab unified single-page responsive UI
│   ├── manifest.json           # Progressive Web App (PWA) manifest
│   └── sw.js                   # Service Worker offline cache engine (v4.0.0)
├── tests/
│   ├── test_api.js             # Automated 31-endpoint HTTP integration suite
│   └── test_aqi_calc.js        # Indian NAQI breakpoint unit validation suite
├── .env.example                # Example environment configuration
├── .gitignore                  # Git ignore rules
├── docker-compose.yml          # Container orchestration configuration
├── Dockerfile                  # Lightweight Alpine container specification
├── package.json                # Project metadata & test scripts
└── README.md                   # Complete platform documentation
```

---

## 📜 License

Distributed under the **MIT License**. Developed for smart cities, public health resilience, and universal clean-air accessibility.

*BREATHE-X — Defending Every Breath.*
