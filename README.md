# Crowdfunder API

A secure backend API for managing crowdfunding campaigns, built with Node.js, Express, and MongoDB.

## Features

- **Authentication**: JWT-based authentication for Owners, Investors, and Admins.
- **Project Owners**:
  - Create and manage projects with funding goals.
  - Set maximum investment percentages per investor.
  - Track project progress and list investors.
  - Manually close projects.
- **Investors**:
  - Browse and invest in open projects.
  - Portfolio tracking (amount and percentage owned).
  - Balance management.
  - Enforced business rules (max 50% capital per investor, cannot exceed remaining capital).
- **Admins**:
  - Global oversight of users and projects.
  - Portfolio monitoring for both owners and investors.
- **Business Logic**:
  - Automatic project closure when the target capital is reached.
  - Real-time percentage calculations.

## Architecture & Diagrams

### Use Case Diagram
![Use Case Diagram](umlImages/useCaseDiagram.png)

### Class Diagram
![Class Diagram](umlImages/classDiagram.png)

### Sequence Diagram
![Sequence Diagram](umlImages/sequenceDiagram.png)

## Getting Started

### Prerequisites

- Node.js
- MongoDB

### Installation

1. Install dependencies:
   ```bash
   npm install
   ```

2. Configure environment variables in `.env`:
   ```env
   PORT=3000
   MONGODB_URI=mongodb://localhost:27017/crowdfunder
   JWT_SECRET=your_jwt_secret
   ```

3. Start the server:
   ```bash
   npm run dev
   ```

## API Endpoints

### Auth
- `POST /api/auth/register`: Register a new user (`role`: 'owner', 'investor', 'admin').
- `POST /api/auth/login`: Login and receive JWT.

### Project Owner (`role: owner`)
- `POST /api/owner/projects`: Create a project.
- `GET /api/owner/projects/my`: List owner's projects.
- `PATCH /api/owner/projects/:id`: Update an open project.
- `DELETE /api/owner/projects/:id`: Delete a project.
- `PATCH /api/owner/projects/:id/close`: Manually close a project.
- `GET /api/owner/projects/:id/investors`: List investors of a project.
- `GET /api/owner/investors/:id/portfolio`: View any investor's portfolio.

### Investor (`role: investor`)
- `GET /api/investor/projects`: List all open projects.
- `GET /api/investor/projects/:id`: Get project details.
- `POST /api/investor/projects/:id/invest`: Invest in a project.
- `GET /api/investor/investments/my`: View personal investment portfolio.
- `PATCH /api/investor/balance`: Add funds to balance.

### Admin (`role: admin`)
- `GET /api/admin/investors`: List all investors.
- `GET /api/admin/owners`: List all project owners.
- `GET /api/admin/owners/:id/portfolio`: View owner's projects and total raised.
- `GET /api/admin/investors/:id/portfolio`: View investor's portfolio.
