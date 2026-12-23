# Use the official Node.js 20 base image
FROM node:20

# Set the working directory inside the container
WORKDIR /app

# Copy package.json and package-lock.json
COPY package*.json ./

# Install project dependencies
RUN npm ci

# Copy the complete project source code
COPY . .

# Compile TypeScript files into JavaScript
RUN npx tsc

# Start the Temporal TypeScript Worker
CMD ["node", "dist/worker.js"]
