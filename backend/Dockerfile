FROM node:18-alpine3.18

WORKDIR /app

# Install OpenSSL and other dependencies required by Prisma
RUN apk add --no-cache \
    openssl \
    ca-certificates \
    wget \
    gnupg \
    libc6-compat

# Add the edge testing repository for libssl1.1
RUN echo "https://dl-cdn.alpinelinux.org/alpine/edge/testing" >> /etc/apk/repositories && \
    apk update && \
    apk add --no-cache libssl1.1

# Copy package files and install dependencies
COPY package*.json ./
RUN npm install

# Copy prisma schema
COPY prisma/ ./prisma/

# Generate Prisma client
RUN npx prisma generate

# Copy the rest of the application
COPY . .

# Create directory for SQLite database
RUN mkdir -p /data/sqlite

# Expose the port the app runs on
EXPOSE 3001

# Command to run the application
CMD ["npm", "start"] 