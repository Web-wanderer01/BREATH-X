# Deployment Guide

### Local Development Preview
1. Clone or navigate to `breathe-x`.
2. Start the integrated platform server:
   ```bash
   node backend/server.js
   ```
3. Open your browser at `http://localhost:3000`.

### Containerized Deployment (Docker)
```bash
docker build -t breathe-x-platform .
docker run -p 3000:3000 -e APP_ENV=production breathe-x-platform
```

### Production Checklist
- Configure SSL/TLS reverse proxy (Nginx or Cloudflare).
- Point `DATABASE_URL` to managed PostgreSQL with PostGIS.
- Enable Redis cache cluster for high-traffic station querying.
- Set up automated health check alerts monitoring `/health`.
