
# Use Node.js 22 LTS
FROM node:22-bookworm-slim

# Set working directory
WORKDIR /app

# Copy dependency files
COPY package.json package-lock.json ./

# Install dependencies
RUN npm ci

# Copy application source
COPY . .

# Build Next.js application
RUN npm run build

# Application port
EXPOSE 3000

# Start Next.js
CMD ["npm", "run", "start", "--", "--hostname", "0.0.0.0"]
