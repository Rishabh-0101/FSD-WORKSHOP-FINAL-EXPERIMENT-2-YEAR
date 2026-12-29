# Assignment 4: Railway Booking GraphQL API

## Run kaise karein
```bash
npm install
npm start
```

http://localhost:3000/graphql par ek-ek karke chalayein:
```graphql
{ searchTrains(source: "Delhi", destination: "Kolkata") { id name availableSeats } }
```
```graphql
mutation { bookTicket(input: {trainId: "1", passengerName: "Aman", age: 21, seatClass: AC_3}) { pnr status train { availableSeats } } }
```
```graphql
{ bookingByPNR(pnr: "PNR1001") { pnr seatClass status train { name } passenger { name bookings { pnr } } } }
```
```graphql
mutation { cancelTicket(pnr: "PNR1001") { status train { availableSeats } } }
```
Train 1 me sirf 2 seats hain, teesri booking par error aayega. Data memory me hai, restart par reset.
