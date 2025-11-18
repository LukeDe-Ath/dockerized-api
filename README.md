# Simple API Endpoint (Dockerized)

This was a Junior DevOps practice run to convert an Express.js project into a docker container, with easy start/stop scripts and a healthcheck endpoint.

Technology used:

- Node.js (Express)
- SQLite3 (mock database)
- Docker & Docker Compose

## Prerequisites

- Docker
- Docker compose

> Node.js is run locally in the container, leaving no need for the host to have it installed.

## How to Build

Clone the repository which includes the source code & a mock database to a folder of your choosing.

Inside the app folder, run the following to build the docker container and run in the background (detached)

```
docker compose build
```

Refer to the `docker-compose.yml` file for any issues.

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

GET request for all products

```
curl http://[IP ADDRESS]:3000/api/products
```

GET request to narrow down the search

```
curl http://[IP ADDRESS]:3000/api/products?category=books
```

Multiple queries

```
curl http://[IP ADDRESS]:3000/api/products?category=books&maxPrice=30
```

Fields can be narrowed down by `id`, `category`, `maxPrice`, or `limit`

The API will return a JSON array:

```
[
  { "id": 1, "name": "Chess Set", "category": "games", "price": 25 },
  { "id": 2, "name": "Jenga", "category": "games", "price": 15 }
]
```

## Healthchecks

The docker container will have the status `healthy` or `unhealthy` which is determined by the API endpoint `/health`. It will return HTTP 200 if the app is running.

An example to check the health using curl:

```
curl http://[IP ADDRESS]:3000/health
```

The expected response should be

```
{ "status": "ok" }
```

## Project structure

- `app/` - Node.js API source code
- `database/` - SQLite database file
- `routes/` - API routes to point to the correct controllers
- `controllers/` - Logic for database queries
- `start.sh` - Starts Docker container
- `stop.sh` - Stops Docker container
- `docker-compose.yml` - Docker Compose configuration
