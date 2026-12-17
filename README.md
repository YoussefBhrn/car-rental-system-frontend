# DriveDesk

A web app for running a small car rental business: cars, customers and rentals in one place. This is the React frontend. It talks to a Spring Boot REST API.

**[Open the app](https://car-rental-system-frontend-three.vercel.app)**. The first visit can take up to two minutes while the free server wakes up.

I built the frontend and the backend on my own for a Java Web Programming course.

![Dashboard with fleet totals and availability](screenshots/dashboard.png)

## What it does

- **Dashboard:** totals for cars, customers and rentals, plus a chart of which cars are free
- **Cars and customers:** add, edit, search and delete, with each one's rental history
- **Rentals:** book a free car for a customer, change the dates, and return it. The backend works out the price
- **Clear errors:** for example, a car with rental history can't be deleted, and the app tells you why

| Customers | Rentals |
|---|---|
| ![List of customers with search](image-2.png) | ![List of rentals with car, customer, dates and total](image-3.png) |

## Built with

- **Frontend:** React 18, TypeScript, Vite, React Router, Axios
- **Backend:** Java 17, Spring Boot, Spring Data JPA, H2 database

## Run it on your computer

You need Node.js 22, JDK 17 or newer, and Maven.

1. In the backend folder, start the API. It runs on http://localhost:8081.
   ```bash
   mvn spring-boot:run
   ```
2. In this folder, start the frontend, then open the address it prints (usually http://localhost:5173).
   ```bash
   npm install
   npm run dev
   ```

The database lives in memory, so it goes back to the sample data each time the backend restarts.

## Put it online

The frontend is on Vercel and the backend is on Render.

`vercel.json` does two jobs:

- It passes every `/api` request on to the backend, so the browser only ever talks to one site
- It sends every other address to `index.html`, so that refreshing a page works

To deploy your own copy, put your backend's address in `vercel.json`, then import this folder into Vercel. The build command is `npm run build` and the output folder is `dist`. Leave `VITE_API_BASE_URL` unset, or set it to `/api`.

### If something goes wrong

| What you see | What to do |
|---|---|
| "Waking up the server" | Wait up to two minutes. Free hosting puts the backend to sleep when nobody uses it |
| "Record not found" on every page | Check the backend address in `vercel.json`, then redeploy |
| "Cannot reach the backend" | Check that the backend is running |

## Project structure

```
src/
  services/       Axios setup and API calls
  components/ui/  Layout, tables, forms and messages
  modules/        Cars, customers, rentals and dashboard pages
  routes/         Page addresses
  utils/          Date formatting
```
