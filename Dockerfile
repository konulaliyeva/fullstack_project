FROM node:20 as build

WORKDIR /usr/src/app

# Copy package.json and package-lock.json to the working directory
COPY package*.json ./

# Install dependencies
RUN npm install

# Copy the rest of the application code
COPY . .

# Build the application
RUN npm run build

# Expose the port that your application runs on (default is 3000 for Next.js)
EXPOSE 3000

# Specify the command to run your application
CMD ["npm", "start"]
