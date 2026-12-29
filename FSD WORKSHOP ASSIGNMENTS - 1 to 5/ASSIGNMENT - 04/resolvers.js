const { GraphQLError } = require('graphql');

const trains = [
  { id: '1', trainNumber: '12301', name: 'Rajdhani Express', source: 'Delhi', destination: 'Kolkata', availableSeats: 2 },
  { id: '2', trainNumber: '12951', name: 'Mumbai Rajdhani', source: 'Delhi', destination: 'Mumbai', availableSeats: 50 },
];
const passengers = [];
const bookings = [];

// nested objects: field maangne par hi resolve hote hain
const toPassenger = (p) => ({ ...p, bookings: () => bookings.filter((b) => b.passengerId === p.id).map(toBooking) });
const toBooking = (b) => ({
  pnr: b.pnr,
  seatClass: b.seatClass,
  status: b.status,
  train: () => trains.find((t) => t.id === b.trainId),
  passenger: () => toPassenger(passengers.find((p) => p.id === b.passengerId)),
});
const findBooking = (pnr) => {
  const b = bookings.find((x) => x.pnr === pnr);
  if (!b) throw new GraphQLError(`PNR ${pnr} not found`);
  return b;
};

module.exports = {
  searchTrains: ({ source, destination }) =>
    trains.filter((t) => t.source.toLowerCase() === source.toLowerCase() && t.destination.toLowerCase() === destination.toLowerCase()),
  bookingByPNR: ({ pnr }) => toBooking(findBooking(pnr)),
  bookTicket: ({ input }) => {
    const train = trains.find((t) => t.id === input.trainId);
    if (!train) throw new GraphQLError('Train not found');
    if (!input.passengerName.trim() || input.age <= 0) throw new GraphQLError('Invalid passenger name or age');
    if (train.availableSeats <= 0) throw new GraphQLError('No seats available on this train');
    let p = passengers.find((x) => x.name === input.passengerName && x.age === input.age);
    if (!p) passengers.push((p = { id: String(passengers.length + 1), name: input.passengerName, age: input.age }));
    const booking = { pnr: `PNR${1001 + bookings.length}`, trainId: train.id, passengerId: p.id, seatClass: input.seatClass, status: 'CONFIRMED' };
    train.availableSeats--;
    bookings.push(booking);
    return toBooking(booking);
  },
  cancelTicket: ({ pnr }) => {
    const b = findBooking(pnr);
    if (b.status === 'CANCELLED') throw new GraphQLError('Ticket already cancelled');
    b.status = 'CANCELLED';
    trains.find((t) => t.id === b.trainId).availableSeats++;
    return toBooking(b);
  },
};
