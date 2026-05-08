# Variphi Website

This project consists of a Next.js frontend, Node.js backend, MinIO for file storage, and SQLite database.

## Docker Setup

### Prerequisites

- Docker and Docker Compose installed on your machine
- Git (to clone the repository)

### Getting Started

1. Clone the repository:
```bash
git clone <repository-url>
cd variphi-website
```

2. Create environment files:
```bash
cp backend/.env.example backend/.env
```

3. Build and start the containers:
```bash
docker-compose up -d
```

4. Access the applications:
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:3001/api
   - MinIO Console: http://localhost:9001 (login with minio/minio123)

### Services

- **Frontend**: Next.js application running on port 3000
- **Backend**: Node.js Express API running on port 3001
- **MinIO**: Object storage compatible with Amazon S3 API
  - Console: Port 9001
  - API: Port 9000
- **SQLite**: File-based database stored in a Docker volume

### Development

To make changes to the code:

1. Stop the containers: `docker-compose down`
2. Make your changes to the code
3. Rebuild and start the containers: `docker-compose up -d --build`

### Data Persistence

- MinIO data is stored in the `minio-data` Docker volume
- SQLite database is stored in the `sqlite-data` Docker volume

To completely reset the data:
```bash
docker-compose down -v
```

## Project Structure

- `/website`: Next.js frontend application
- `/backend`: Node.js Express API
- `docker-compose.yml`: Docker Compose configuration
- `Dockerfiles`: Container build instructions 