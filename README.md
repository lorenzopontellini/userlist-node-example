# UserList 
This repository is a sample project designed to demonstrate how to integrate a **Vue.js** frontend with a **Node.js** backend, providing a practical example for evaluating the use of these technologies together in a containerized environment using Docker and Docker Compose.

## Features
- **Frontend**: Vue.js (authentication, session management)
- **Backend**: Node.js REST API (user login, session validation)
- **Containerization**: Separate Dockerfiles per service, unified Docker Compose setup

## Project Structure
Below how the folder are organized.

```bash
/backend-user-service      # Microservizio Node.js Express
    /src
        - controllers/
        - models/
        - routes/
        - app.js
        - package.json
    /Dockerfile
/frontend-vue-app          # Frontend Vue.js
    /src
        - components/
        - views/
        - App.vue
        - main.js
        - package.json
    /Dockerfile
/docker-compose.yml        # Compose per orchestrazione locale
/README.md
```
## Local Development
Run frontend and backend independently on your machine.

### Clone the Repository
```
git clone <your-repository-url>
cd <your-repository-directory>
```

### Start Backend
```
cd backend
npm install
npm start # Server runs on http://localhost:3000
```

### Start Frontend
```
cd frontend
npm install
npm run serve # App runs on http://localhost:8080
```

## Dockerized Development
Build and run both services as containers, connected via Docker Compose.
```
docker-compose up --build
```

## Project Structure
This example project provides a basic fullstack application with separate frontend and backend services. The Vue.js frontend offers a user login form with session management and navigation. 

The Node.js backend exposes authentication endpoints that validate user credentials and manage login sessions.

Users can log in through the frontend; their credentials are securely sent to the backend for verification. Once authenticated, the frontend stores an access token in the browser, enabling navigation to protected views until logout or session timeout. 
All components are ready to run either locally or inside Docker containers for easy evaluation and extension.

## License

[MIT](https://choosealicense.com/licenses/mit/)