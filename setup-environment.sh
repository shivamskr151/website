#!/bin/bash

# Colors for better readability
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
NC='\033[0m' # No Color

echo -e "${YELLOW}Setting up VariPhi environment...${NC}"

# Check if docker is running
if ! docker info > /dev/null 2>&1; then
  echo -e "${RED}Error: Docker is not running. Please start Docker and try again.${NC}"
  exit 1
fi

# Check if docker-compose is installed
if ! command -v docker-compose &> /dev/null; then
  echo -e "${RED}Error: docker-compose is not installed. Please install it and try again.${NC}"
  exit 1
fi

# Check if containers exist before trying to start them
if ! docker ps -a | grep -q "variphi-minio" || ! docker ps -a | grep -q "variphi-backend"; then
  echo -e "${YELLOW}Some containers don't exist. Starting all containers with docker-compose...${NC}"
  docker-compose up -d
  echo -e "${YELLOW}Waiting for containers to start...${NC}"
  sleep 15
else
  # Check if containers are running
  if ! docker ps | grep -q "variphi-minio" || ! docker ps | grep -q "variphi-backend"; then
    echo -e "${YELLOW}Some containers not running. Starting containers...${NC}"
    docker-compose start
    echo -e "${YELLOW}Waiting for containers to start...${NC}"
    sleep 10
  fi
fi

# Ensure all containers are up
echo -e "${YELLOW}Ensuring all containers are running...${NC}"
if ! docker ps | grep -q "variphi-minio" || ! docker ps | grep -q "variphi-backend"; then
  echo -e "${YELLOW}Still missing some containers. Trying docker-compose up -d...${NC}"
  docker-compose up -d
  sleep 10
  
  # Final check
  if ! docker ps | grep -q "variphi-minio" || ! docker ps | grep -q "variphi-backend"; then
    echo -e "${RED}Failed to start all required containers. Please check docker logs and try again.${NC}"
    docker ps
    exit 1
  fi
fi

# =========================================
# 1. DATABASE INITIALIZATION
# =========================================

echo -e "${YELLOW}Initializing database...${NC}"

# Check if the .env file exists and has DATABASE_URL
echo -e "${YELLOW}Checking .env file...${NC}"
if [ ! -f backend/.env ]; then
  echo -e "${RED}Error: backend/.env file not found. Creating from example...${NC}"
  if [ -f backend/.env.example ]; then
    cp backend/.env.example backend/.env
    echo -e "${GREEN}Created .env file from example.${NC}"
  else
    echo -e "${RED}Error: .env.example file not found. Creating minimal .env file...${NC}"
    cat > backend/.env << EOF
PORT=3001
DATABASE_URL=file:/data/sqlite/database.sqlite
UPLOAD_S3_REGION=us-east-1
UPLOAD_ACCESS_KEY_ID=minio
UPLOAD_ACCESS_KEY_SECRET=minio123
UPLOAD_S3_BUCKET_NAME=variphi-uploads
UPLOAD_S3_ENDPOINT=http://minio:9000
EOF
    echo -e "${GREEN}Created minimal .env file.${NC}"
  fi
fi

# Ensure DATABASE_URL is set correctly
if ! grep -q "DATABASE_URL=" backend/.env; then
  echo -e "${YELLOW}Adding DATABASE_URL to .env file...${NC}"
  echo "DATABASE_URL=file:/data/sqlite/database.sqlite" >> backend/.env
  echo -e "${GREEN}Added DATABASE_URL to .env file.${NC}"
fi

# Ensure the database directory exists in the container
echo -e "${YELLOW}Ensuring database directory exists...${NC}"
docker exec variphi-backend sh -c 'mkdir -p /data/sqlite' || {
  echo -e "${RED}Failed to create database directory. Please check permissions.${NC}"
  exit 1
}

# Run Prisma migrations
echo -e "${YELLOW}Running database migrations...${NC}"
if docker exec variphi-backend sh -c 'cd /app && npx prisma migrate deploy'; then
  echo -e "${GREEN}Database migrations completed successfully!${NC}"
else
  echo -e "${RED}Failed to run migrations. Attempting to fix...${NC}"
  
  # Try to regenerate Prisma client
  echo -e "${YELLOW}Regenerating Prisma client...${NC}"
  if docker exec variphi-backend sh -c 'cd /app && npx prisma generate'; then
    echo -e "${GREEN}Prisma client regenerated. Retrying migrations...${NC}"
    if docker exec variphi-backend sh -c 'cd /app && npx prisma migrate deploy'; then
      echo -e "${GREEN}Database migrations completed successfully!${NC}"
    else
      echo -e "${RED}Migrations failed again. Checking for more issues...${NC}"
      
      # Try with explicit database path
      echo -e "${YELLOW}Trying with explicit database path...${NC}"
      docker exec variphi-backend sh -c 'cd /app && DATABASE_URL="file:/data/sqlite/database.sqlite" npx prisma migrate deploy'
      
      if [ $? -eq 0 ]; then
        echo -e "${GREEN}Database migrations completed successfully with explicit path!${NC}"
      else
        echo -e "${RED}All migration attempts failed. Container logs:${NC}"
        docker logs variphi-backend --tail 30
        echo -e "${YELLOW}Do you want to continue with MinIO setup? (y/n)${NC}"
        read -r continue_setup
        if [[ "$continue_setup" != "y" ]]; then
          echo -e "${YELLOW}Exiting setup...${NC}"
          exit 1
        fi
      fi
    fi
  else
    echo -e "${RED}Failed to regenerate Prisma client. Container logs:${NC}"
    docker logs variphi-backend --tail 30
    echo -e "${YELLOW}Do you want to continue with MinIO setup? (y/n)${NC}"
    read -r continue_setup
    if [[ "$continue_setup" != "y" ]]; then
      echo -e "${YELLOW}Exiting setup...${NC}"
      exit 1
    fi
  fi
fi

# =========================================
# 2. MINIO SETUP
# =========================================

echo -e "${GREEN}Setting up MinIO...${NC}"

# Define MinIO root credentials
MINIO_ROOT_USER="minio"
MINIO_ROOT_PASSWORD="minio123"

# Ask for custom access and secret keys
echo -e "${YELLOW}Please enter MinIO access key (leave blank for random generation):${NC}"
read -r custom_access_key
echo -e "${YELLOW}Please enter MinIO secret key (leave blank for random generation):${NC}"
read -r custom_secret_key

# Generate random keys if not provided
if [ -z "$custom_access_key" ]; then
  MINIO_ACCESS_KEY=$(LC_ALL=C tr -dc 'A-Za-z0-9' < /dev/urandom | head -c 20)
else
  MINIO_ACCESS_KEY=$custom_access_key
fi

if [ -z "$custom_secret_key" ]; then
  MINIO_SECRET_KEY=$(LC_ALL=C tr -dc 'A-Za-z0-9' < /dev/urandom | head -c 32)
else
  MINIO_SECRET_KEY=$custom_secret_key
fi

echo -e "${YELLOW}Using access key: ${MINIO_ACCESS_KEY}${NC}"
echo -e "${YELLOW}Using secret key: ${MINIO_SECRET_KEY}${NC}"

# 1. First check if MinIO console is accessible
echo -e "${YELLOW}Checking MinIO console access...${NC}"
HTTP_STATUS=$(curl -s -o /dev/null -w "%{http_code}" http://localhost:9001 || echo "000")
if [[ "$HTTP_STATUS" =~ ^[2-3][0-9][0-9]$ ]]; then
  echo -e "${GREEN}MinIO console is accessible at http://localhost:9001${NC}"
  echo -e "${YELLOW}You can log in to http://localhost:9001 with:${NC}"
  echo -e "${YELLOW}Username: ${MINIO_ROOT_USER}${NC}"
  echo -e "${YELLOW}Password: ${MINIO_ROOT_PASSWORD}${NC}"
else
  echo -e "${RED}Failed to connect to MinIO console at http://localhost:9001 (Status: $HTTP_STATUS)${NC}"
  echo -e "${YELLOW}Checking if MinIO API is accessible...${NC}"
  HTTP_STATUS=$(curl -s -o /dev/null -w "%{http_code}" http://localhost:9000 || echo "000")
  if [[ ! "$HTTP_STATUS" =~ ^[2-3][0-9][0-9]$ ]]; then
    echo -e "${RED}MinIO is not accessible (Status: $HTTP_STATUS). Please check if containers are running properly.${NC}"
    echo -e "${YELLOW}Container logs:${NC}"
    docker logs variphi-minio --tail 20
    echo -e "${YELLOW}Do you want to continue anyway? This might not work. (y/n)${NC}"
    read -r continue_setup
    if [[ "$continue_setup" != "y" ]]; then
      echo -e "${YELLOW}Exiting setup...${NC}"
      exit 1
    fi
  fi
fi

# 2. Create a policy file for the new user
echo -e "${YELLOW}Creating MinIO policy...${NC}"
cat > /tmp/policy.json << EOF
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Effect": "Allow",
      "Action": [
        "s3:GetObject",
        "s3:PutObject",
        "s3:ListBucket",
        "s3:DeleteObject"
      ],
      "Resource": [
        "arn:aws:s3:::variphi-uploads/*",
        "arn:aws:s3:::variphi-uploads"
      ]
    }
  ]
}
EOF

# 3. Use MinIO client to configure and create access keys
echo -e "${YELLOW}Configuring MinIO client...${NC}"
docker exec variphi-minio mc config host add myminio http://localhost:9000 ${MINIO_ROOT_USER} ${MINIO_ROOT_PASSWORD} || {
  echo -e "${YELLOW}Using internal network address...${NC}"
  docker exec variphi-minio mc config host add myminio http://minio:9000 ${MINIO_ROOT_USER} ${MINIO_ROOT_PASSWORD} || {
    echo -e "${RED}Failed to configure MinIO client. Please check credentials and try again.${NC}"
    echo -e "${YELLOW}Do you want to continue anyway? (y/n)${NC}"
    read -r continue_setup
    if [[ "$continue_setup" != "y" ]]; then
      exit 1
    fi
  }
}

# 4. Create bucket if it doesn't exist
echo -e "${YELLOW}Creating bucket 'variphi-uploads' if it doesn't exist...${NC}"
docker exec variphi-minio mc mb myminio/variphi-uploads --ignore-existing || {
  echo -e "${YELLOW}Bucket might already exist or creation failed. Continuing...${NC}"
}

# 5. Set bucket policy to public
echo -e "${YELLOW}Setting bucket policy to public...${NC}"
docker exec variphi-minio mc policy set public myminio/variphi-uploads || {
  echo -e "${RED}Failed to set bucket policy. Continuing...${NC}"
}

# 6. Copy policy file to MinIO container
echo -e "${YELLOW}Copying policy file to MinIO container...${NC}"
docker cp /tmp/policy.json variphi-minio:/tmp/policy.json

# 7. Create policy in MinIO
echo -e "${YELLOW}Creating policy in MinIO...${NC}"
docker exec variphi-minio mc admin policy create myminio variphi-policy /tmp/policy.json || {
  echo -e "${YELLOW}Trying alternative command format...${NC}"
  docker exec variphi-minio mc admin policy add myminio variphi-policy /tmp/policy.json || {
    echo -e "${RED}Failed to create policy in MinIO. Please create it manually in the web console.${NC}"
    echo -e "${YELLOW}Go to http://localhost:9001, login, and create a policy with the following:${NC}"
    cat /tmp/policy.json
    echo -e "${YELLOW}Press Enter to continue after creating the policy...${NC}"
    read -r
  }
}

# 8. Create user in MinIO
echo -e "${YELLOW}Creating user '${MINIO_ACCESS_KEY}' in MinIO...${NC}"
docker exec variphi-minio mc admin user add myminio ${MINIO_ACCESS_KEY} ${MINIO_SECRET_KEY} || {
  echo -e "${RED}Failed to create user in MinIO. User might already exist or there was an error.${NC}"
  echo -e "${YELLOW}Please create a user manually in the web console:${NC}"
  echo -e "${YELLOW}1. Go to http://localhost:9001 and login${NC}"
  echo -e "${YELLOW}2. Navigate to Identity > Users and click 'Create User'${NC}"
  echo -e "${YELLOW}3. Use the following credentials:${NC}"
  echo -e "${YELLOW}   - Access Key: ${MINIO_ACCESS_KEY}${NC}"
  echo -e "${YELLOW}   - Secret Key: ${MINIO_SECRET_KEY}${NC}"
  echo -e "${YELLOW}Press Enter to continue after creating the user...${NC}"
  read -r
}

# 9. Attach policy to user
echo -e "${YELLOW}Attaching policy to user...${NC}"
docker exec variphi-minio mc admin policy attach myminio variphi-policy --user=${MINIO_ACCESS_KEY} || {
  echo -e "${YELLOW}Trying alternative command format...${NC}"
  docker exec variphi-minio mc admin policy set myminio variphi-policy user=${MINIO_ACCESS_KEY} || {
    echo -e "${RED}Failed to attach policy to user. Please attach it manually in the web console:${NC}"
    echo -e "${YELLOW}1. Go to http://localhost:9001 and login${NC}"
    echo -e "${YELLOW}2. Navigate to Identity > Users and select your user${NC}"
    echo -e "${YELLOW}3. Click 'Set Policies' and select 'variphi-policy'${NC}"
    echo -e "${YELLOW}Press Enter to continue after attaching the policy...${NC}"
    read -r
  }
}

echo -e "${GREEN}MinIO access key created successfully!${NC}"
echo -e "${YELLOW}----------------------------------------${NC}"
echo -e "${YELLOW}MinIO Access Key: ${MINIO_ACCESS_KEY}${NC}"
echo -e "${YELLOW}MinIO Secret Key: ${MINIO_SECRET_KEY}${NC}"
echo -e "${YELLOW}----------------------------------------${NC}"

# =========================================
# 3. UPDATE BACKEND ENV AND RESTART
# =========================================

echo -e "${YELLOW}Updating backend .env file with new credentials...${NC}"

# Check if .env file exists
if [ ! -f backend/.env ]; then
  echo -e "${RED}Error: backend/.env file not found. Creating a basic one...${NC}"
  cat > backend/.env << EOF
PORT=3001
DATABASE_URL=file:/data/sqlite/database.sqlite
UPLOAD_S3_REGION=us-east-1
UPLOAD_ACCESS_KEY_ID=${MINIO_ACCESS_KEY}
UPLOAD_ACCESS_KEY_SECRET=${MINIO_SECRET_KEY}
UPLOAD_S3_BUCKET_NAME=variphi-uploads
UPLOAD_S3_ENDPOINT=http://minio:9000
EOF
else
  # Create a backup of the original .env file
  cp backend/.env backend/.env.backup
  
  # Update the .env file with new credentials
  # Check for OS type to handle sed command differently
  if [[ "$OSTYPE" == "darwin"* ]]; then
    # macOS
    sed -i '' "s|UPLOAD_ACCESS_KEY_ID=.*|UPLOAD_ACCESS_KEY_ID=${MINIO_ACCESS_KEY}|" backend/.env
    sed -i '' "s|UPLOAD_ACCESS_KEY_SECRET=.*|UPLOAD_ACCESS_KEY_SECRET=${MINIO_SECRET_KEY}|" backend/.env
  else
    # Linux
    sed -i "s|UPLOAD_ACCESS_KEY_ID=.*|UPLOAD_ACCESS_KEY_ID=${MINIO_ACCESS_KEY}|" backend/.env
    sed -i "s|UPLOAD_ACCESS_KEY_SECRET=.*|UPLOAD_ACCESS_KEY_SECRET=${MINIO_SECRET_KEY}|" backend/.env
  fi
fi

echo -e "${GREEN}Backend .env file updated successfully!${NC}"

# Restart the backend container to ensure env vars are updated
echo -e "${YELLOW}Restarting backend container to apply new environment variables...${NC}"
docker-compose stop backend
docker-compose rm -f backend
docker-compose up -d backend

# Verify backend is running
echo -e "${YELLOW}Verifying backend is running...${NC}"
sleep 5 # Give it a moment to start up

if docker ps | grep -q "variphi-backend"; then
  echo -e "${GREEN}Backend container is running!${NC}"
  
  # Wait a moment for the backend to fully start
  echo -e "${YELLOW}Waiting for backend to initialize...${NC}"
  sleep 10
  
  # Check if backend environment variables are set correctly
  echo -e "${YELLOW}Checking backend environment variables...${NC}"
  BACKEND_ENV=$(docker exec variphi-backend sh -c 'env | grep UPLOAD' 2>/dev/null)
  if echo "$BACKEND_ENV" | grep -q "${MINIO_ACCESS_KEY}"; then
    echo -e "${GREEN}Backend environment variables are set correctly!${NC}"
    echo -e "${YELLOW}Current environment variables:${NC}"
    echo "$BACKEND_ENV"
  else
    echo -e "${RED}Backend environment variables might not be updated. Please check manually.${NC}"
    echo -e "${YELLOW}Current environment variables:${NC}"
    echo "$BACKEND_ENV"
    echo -e "${YELLOW}You may need to rebuild the backend container with:${NC}"
    echo -e "${YELLOW}docker-compose up -d --build backend${NC}"
  fi
else
  echo -e "${RED}Backend container is not running. Please check docker logs.${NC}"
  docker logs variphi-backend --tail 20
fi

echo -e "${GREEN}Setup complete!${NC}"
echo -e "${YELLOW}----------------------------------------${NC}"
echo -e "${YELLOW}Database: Initialized${NC}"
echo -e "${YELLOW}MinIO Web Console: http://localhost:9001${NC}"
echo -e "${YELLOW}MinIO API Endpoint: http://localhost:9000${NC}"
echo -e "${YELLOW}Backend API: http://localhost:3001${NC}"
echo -e "${YELLOW}----------------------------------------${NC}" 