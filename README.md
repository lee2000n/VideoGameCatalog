# Video Game Catalog Assignment

This repository contains a simple two-page video game catalogue built for the Newton Connectivity Systems Application Developer candidate assignment.

## Features

- Browse video game catalogue entries
- Edit an existing video game entry
- ASP.NET Core Web API backend
- Entity Framework Core with SQL Server LocalDB
- Code First migration and seed data
- Angular frontend with Angular Router
- Bootstrap styling
- Backend unit tests with xUnit

## Project Structure

```text
VideoGameCatalog
├── backend
│   ├── VideoGameCatalog.Api
│   └── VideoGameCatalog.Tests
└── frontend
```

## Technology Stack

- ASP.NET Core 8
- Entity Framework Core 8
- SQL Server LocalDB / SQL Server Express
- Angular
- Bootstrap 5
- ng-bootstrap dependency included
- xUnit

## Prerequisites

- Visual Studio 2022
- .NET 8 SDK
- SQL Server LocalDB or SQL Server Express
- Node.js
- Angular CLI

Install Angular CLI if needed:

```bash
npm install -g @angular/cli
```

## Run the Backend

From the repository root:

```bash
cd backend/VideoGameCatalog.Api
dotnet restore
dotnet run
```

The API should start on a localhost HTTPS URL such as:

```text
https://localhost:7042
```

Swagger is available in development mode:

```text
https://localhost:7042/swagger
```

The database is created automatically using the included EF Core migration when the API starts.

## Run the Frontend

Open another terminal:

```bash
cd frontend
npm install
npm start
```

The Angular app should run at:

```text
http://localhost:4200
```

If your API starts on a different HTTPS port, update this file:

```text
frontend/src/environments/environment.ts
```

## Run Unit Tests

From the repository root:

```bash
cd backend/VideoGameCatalog.Tests
dotnet test
```

## API Endpoints

```http
GET /api/videogames
GET /api/videogames/{id}
PUT /api/videogames/{id}
```

## Design Notes

The assignment emphasizes code clarity and framework usage rather than UI design. For that reason, the UI is intentionally simple and uses Bootstrap for layout and styling.

The backend uses a small service layer between the controller and EF Core context. This keeps controller logic simple and makes business logic easier to test.

DTOs are used so the API does not directly expose EF Core entities.
