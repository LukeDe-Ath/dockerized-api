# Simple API Endpoint (Dockerized)

This was a Junior DevOps practice run to convert an Express.js project into a docker container, with easy start/stop scripts and a healthcheck endpoint.

## How to Build
Inside the app folder, run the following to build the docker container and run in the background (detached)

```
docker compose build
```

Refer to the ```docker-compose.yml``` file for any issues.

## How to run start/stop scripts

In the app folder, run the following in the terminal:
```
./start.sh
```

To stop the container:
```
./stop.sh
```

## How to test the API

Use an API testing software like Postman, or terminal commands like curl can be used to access the API.