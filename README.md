# ABC Pharmacy SPA

## Prerequisites
- .NET 8 SDK
- Node.js 18+ and npm
- Angular CLI: `npm install -g @angular/cli`

## Run the API (Backend)

```bash
cd PharmacyApi
dotnet run
```
API runs at: http://localhost:5000

## Run the Angular App (Frontend)

```bash
cd pharmacy-app
npm install
npm start
```
App runs at: http://localhost:4200

## Features
- View medicine inventory with color indicators
- Red background: expiry within 30 days
- Yellow background: quantity below 10
- Search medicines by name
- Add new medicines
- Record sales and view sales history
