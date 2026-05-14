# CloudCart - Microservices E-Commerce Platform on Microsoft Azure

CloudCart is a cloud-native microservices-based e-commerce application built using React, Node.js, Docker, Kubernetes, and Microsoft Azure.

The project demonstrates modern DevOps and cloud engineering concepts including:
- Microservices Architecture
- Docker Containerization
- API Gateway
- Kubernetes Orchestration
- Azure Kubernetes Service (AKS)
- Azure Container Registry (ACR)
- Cloud Deployment

---

# Architecture

```text
Frontend (React)
       |
API Gateway
       |
--------------------------------
| User | Product | Order |
--------------------------------
       |
Azure Kubernetes Service (AKS)
       |
Azure Container Registry (ACR)
```

---

# Features

- Microservices-based backend
- API Gateway routing
- Dockerized services
- Kubernetes deployments
- Azure cloud deployment
- Scalable architecture
- Frontend integrated with backend APIs
- Publicly accessible services using LoadBalancer

---

# Tech Stack

## Frontend
- React.js

## Backend
- Node.js
- Express.js

## DevOps & Cloud
- Docker
- Kubernetes
- Azure Kubernetes Service (AKS)
- Azure Container Registry (ACR)

---

# Project Structure

```text
cloudcart/
│
├── frontend/
├── gateway/
├── user-service/
├── product-service/
├── order-service/
├── k8s/
└── docker-compose.yml
```

---

# Microservices

## User Service
Handles user-related APIs.

Endpoint:
```text
/users
```

---

## Product Service
Handles product-related APIs.

Endpoint:
```text
/products
```

---

## Order Service
Handles order-related APIs.

Endpoint:
```text
/orders
```

---

# API Gateway

The API Gateway acts as a single entry point for all backend services.

Responsibilities:
- Request routing
- Centralized access
- Service abstraction
- Cross-Origin Resource Sharing (CORS)

---

# Docker Containerization

Each service is containerized independently using Docker.

Example services:
- user-service
- product-service
- order-service
- gateway
- frontend

---

# Kubernetes Deployment

The application is deployed on Azure Kubernetes Service (AKS).

Kubernetes resources used:
- Deployments
- Services
- LoadBalancers
- Pods

---

# Azure Services Used

| Service | Purpose |
|---|---|
| Azure Kubernetes Service (AKS) | Container orchestration |
| Azure Container Registry (ACR) | Docker image registry |
| Azure Resource Group | Resource management |

---

# Running Locally

## Clone Repository

```bash
git clone https://github.com/YOUR_USERNAME/cloudcart-microservices.git
```

---

## Start Application

```bash
docker-compose up --build
```

---

## Frontend

```text
http://localhost:3005
```

---

# Kubernetes Deployment

Apply Kubernetes manifests:

```bash
kubectl apply -f k8s/
```

Check pods:

```bash
kubectl get pods
```

Check services:

```bash
kubectl get services
```

---

# Screenshots

Add screenshots here:
- Application UI
- Docker containers
- Kubernetes pods
- Azure AKS
- Azure ACR

---

# Learning Outcomes

This project helped in understanding:
- Microservices architecture
- Docker containerization
- Kubernetes orchestration
- Azure cloud deployment
- API Gateway architecture
- Cloud-native application deployment

---

# Future Improvements

- CI/CD Pipeline
- Authentication & Authorization
- Database integration
- Helm Charts
- Monitoring & Logging
- Ingress Controller
- HTTPS Support

---

# Author

Nashit Shahi

Cloud & DevOps Enthusiast
