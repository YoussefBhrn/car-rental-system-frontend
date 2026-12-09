# DriveDesk — Car Rental System frontend

Milestone 3 for Java Web Programming. React 18, TypeScript, Vite, React Router, Axios and responsive CSS. The application manages cars, customers and rentals through the existing Spring Boot REST API. No frontend sample data is used.

## Local setup
1. Start the original Milestone 2 backend with JDK 17+ and Maven: `mvn spring-boot:run`.
2. Install Node.js 22 and open a terminal in this frontend directory.
3. Copy `.env.example` to `.env` (on macOS: `cp .env.example .env`).
4. Run `npm install`, then `npm run dev`. Open the URL printed by Vite (normally http://localhost:5173).
5. Run `npm run build` to type-check and create the production bundle.

## API configuration and deployment
The supplied backend README specifies http://localhost:8080 and says it has not been deployed. Local frontend requests use `/api` via Vite's proxy. To use a deployed backend during development, set `BACKEND_PROXY_TARGET=https://YOUR-BACKEND-HOST` and leave `VITE_API_BASE_URL=/api`. For a production static build, set `VITE_API_BASE_URL=https://YOUR-BACKEND-HOST/api` before building; the deployed API must permit the frontend origin via CORS, or use a same-origin reverse proxy with `/api`. Configure the host to serve index.html for frontend routes; a Netlify-compatible `_redirects` file is included. Build command: `npm run build`; publish directory: `dist`.

Backend deployment URL: pending actual deployment.
Frontend deployment URL: pending actual deployment.

## Structure
```
src/
  services/        Axios configuration and centralized API functions
  utils/           LocalDate formatting
  components/ui/   Layout, feedback, tables, forms, data-loading hook
  modules/
    car/           DTOs and car pages
    customer/      DTOs and customer pages
    rental/        DTOs and rental pages
    dashboard/     Dashboard and live chart
  routes/          React Router configuration
  App.tsx
  main.tsx
```

## API integration
Cars, customers and rentals use GET, POST, PUT and DELETE on their existing `/api` routes. Car details consume `/cars/{id}/rentals` (CarWithRentalsResponseDTO). Rental details consume `/rentals/{id}/details` (RentalWithDetailsResponseDTO). Customer details use `/customers/{id}`, `/customers/{id}/rentals` and `/customers/{id}/cars`. Returning a rental uses PATCH `/rentals/{id}/return`. Prices and availability changes are calculated by the backend. Active rentals must be returned before deletion; records with rental history may not be deletable. Backend errors are displayed rather than bypassed.

## Demonstration and verification checklist
- Open dashboard; compare totals and chart against backend records.
- Create a car with a unique plate, and a customer with a unique license/email. View and edit each.
- Create a rental using the new available car and customer, with today or a future start date and a later end date. Edit its dates while active.
- Navigate rental → car/customer → rental history; confirm both aggregated endpoints in browser Network tools.
- Return the rental, then delete it; delete the new car/customer if the backend permits.
- Try cancelling a deletion, invalid dates, missing fields, a nonexistent ID, search/filter/reset and a stopped backend. Check mobile viewport.
- Capture actual running dashboard, listing, details and form screenshots in `screenshots/` and embed them here before submission.
- Create the team GitHub repository and commit actual contributions as work progresses. Push the project and include both deployed URLs. Do not fabricate commit history or screenshots.

## Verification status
Source reviewed against supplied Java controllers, DTOs and service rules. Dependency installation in the authoring environment failed with npm registry DNS error (EAI_AGAIN); production build and live browser/API tests remain unverified. No deployment or GitHub repository was created. Run the checklist above before submitting.




## SCREEN SHOTS
- dashboard

![alt text](image.png)


- cars 
![alt text](image-1.png)


- customers
![alt text](image-2.png)

- retanls
![alt text](image-3.png)

- car details
![alt text](image-4.png)

- customer details


- rental details


- create rental