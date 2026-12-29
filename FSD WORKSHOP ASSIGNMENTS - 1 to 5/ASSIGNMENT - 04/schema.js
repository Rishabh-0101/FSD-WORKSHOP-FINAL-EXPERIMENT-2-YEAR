const { buildSchema } = require('graphql');

module.exports = buildSchema(`
  enum SeatClass { SLEEPER AC_3 AC_2 }
  type Train { id: ID!, trainNumber: String!, name: String!, source: String!, destination: String!, availableSeats: Int! }
  type Passenger { id: ID!, name: String!, age: Int!, bookings: [Booking!]! }
  type Booking { pnr: ID!, train: Train!, passenger: Passenger!, seatClass: SeatClass!, status: String! }
  input BookingInput { trainId: ID!, passengerName: String!, age: Int!, seatClass: SeatClass! }
  type Query { searchTrains(source: String!, destination: String!): [Train!]!, bookingByPNR(pnr: ID!): Booking }
  type Mutation { bookTicket(input: BookingInput!): Booking!, cancelTicket(pnr: ID!): Booking! }
`);
