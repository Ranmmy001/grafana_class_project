# Use the official lightweight Node.js 20 image
FROM node:20-alpine


# Set working directory inside the container
WORKDIR /app


# Copy package files first (allows Docker layer caching)
COPY package*.json ./


# Install dependencies neede for the app to run
RUN npm ci 


# Copy application source code
COPY . .


# Expose the port our app runs on
EXPOSE 3000


# Start the application
CMD ["node", "src/app.js"]