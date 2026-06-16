Monitoring Stack with Node.js, Prometheus & Grafana

Project Overview

This project demonstrates the implementation of a complete application monitoring solution using Node.js, Prometheus, Grafana, Docker, and Docker Compose.
The application exposes custom and system metrics which are collected by Prometheus and visualized through Grafana dashboards. The setup provides real-time insights into application performance, request latency, traffic patterns, and error rates.
This project simulates a production-style monitoring environment and showcases modern observability practices used in cloud-native and DevOps environments.

┌─────────────────┐
│   End Users     │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│   Node.js App   │
│ (Express API)   │
└────────┬────────┘
         │
         │ /metrics
         ▼
┌─────────────────┐
│   Prometheus    │
│ Metrics Server  │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│    Grafana      │
│ Visualization   │
└─────────────────┘

Technologies Used:

JavaScript (Node.js)
Express.js
Prometheus
Grafana
Docker
Docker Compose
Prom-Client

Features:

Application Monitoring
HTTP request counting
Request duration tracking
Response status monitoring
Active user simulation metric
Default Node.js runtime metrics collection

Prometheus Integration:

Custom metrics exposure via /metrics
Automated metric scraping every 15 seconds
Persistent metrics storage

Grafana Visualization:

Real-time dashboard creation
Performance monitoring
Latency analysis
Error tracking
Traffic monitoring

Containerization:

Dockerized Node.js application
Multi-container orchestration with Docker Compose
Persistent storage using Docker volumes
Isolated service networking

grafana-demo/
├── src/
│   └── app.js
├── Dockerfile
├── docker-compose.yml
├── prometheus.yml
├── package.json
└── package-lock.json


API Endpoints;
Home Endpoint:
GET /  : Returns a welcome message and timestamp.
{
  "message": "Hello from Grafana Demo!",
  "timestamp": 1717000000000
}

Users Endpoint:
GET /api/users  : Simulates a normal API request with a small random delay.
{
  "users": ["Alice", "Bob", "Charlie"]
}


Slow Endpoint
GET /api/slow:  Simulates high-latency requests for monitoring and alert testing.
{
  "message": "This was slow on purpose"
}

Error Endpoint
GET /api/error:   Simulates server-side failures.
{
  "error": "Simulated internal server error"
}

Metrics Endpoint
GET /metrics:  Exposes Prometheus-formatted metrics for scraping.


Metrics Collected:
Custom Metrics
HTTP Request Counter
Tracks the total number of requests processed by the application.

Labels:

Method
Route
Status Code


HTTP Request Duration:
Measures request processing time using Prometheus Histograms.

Labels:

Method
Route
Status Code


Active Users Gauge:
Simulates active users and updates every 30 seconds.


Default Metrics:
Collected automatically through Prometheus Client:

CPU Usage
Memory Usage
Event Loop Lag
Process Uptime
Garbage Collection Statistics


Running the Project:
Clone Repository
git clone <repository-url>
cd grafana-demo

Start All Services:
docker compose up --build -d
This command:

Builds the Node.js application image
Starts Node.js
Starts Prometheus
Starts Grafana
Creates the monitoring network
Mounts required volumes

Verify Running Containers:
docker ps

Expected Services:
node-app
prometheus
grafana


Accessing Services
| Service             | URL                                                            |
| ------------------- | -------------------------------------------------------------- |
| Node.js Application | [http://localhost:3000](http://localhost:3000)                 |
| Metrics Endpoint    | [http://localhost:3000/metrics](http://localhost:3000/metrics) |
| Prometheus          | [http://localhost:9090](http://localhost:9090)                 |
| Grafana             | [http://localhost:3001](http://localhost:3001)                 |


Grafana Login
Username: admin
Password: admin123


Configuring Grafana
Add Prometheus Data Source

Navigate to:
Connections → Data Sources → Add Data Source
Select: Prometheus
Use the URL:http://prometheus:9090
Click:Save & Test

Monitoring Use Cases

This project demonstrates:

Application Performance Monitoring (APM)
Observability Fundamentals
Infrastructure Monitoring
Containerized Monitoring Solutions
Metrics Collection and Visualization
DevOps Monitoring Workflows
Learning Outcomes

Through this project, I gained practical experience in:

Building monitored Node.js applications
Implementing custom Prometheus metrics
Creating Grafana dashboards
Docker containerization
Multi-service orchestration using Docker Compose
Monitoring and observability best practices
Performance and latency analysis


Future Enhancements:
Alert Manager integration
Slack and Email notifications
Kubernetes deployment
CI/CD integration
Advanced Grafana dashboards
Log aggregation with Loki
Distributed tracing with Jaeger or OpenTelemetry

Author:
OLARANMY OLATUNDE
Software Engineer | DevOps Enthusiast | Cloud & Observability Practitioner
