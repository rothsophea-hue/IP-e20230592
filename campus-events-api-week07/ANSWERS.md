# Answers

## 1. Why does Booking have an eventId column but Event has no bookingIds column?

Booking has eventId because each booking belongs to one event.
One event can have many bookings. The many side of a one-to-many
relationship stores the foreign key.

## 2. Why keep booked instead of calculating it every time?

We keep booked to quickly know how many seats have been reserved.
The code must update booked whenever a booking is created or deleted.
We should use transactions to keep the data correct.

## 3. What is the difference between migrate dev and generate?

prisma migrate dev creates and applies database migrations.
prisma generate creates the Prisma Client used by the application.
Migrate dev changes the database, while generate does not.

## 4. What is the N+1 query problem?

The N+1 problem happens when the application runs one query
to get events and another query for each event's bookings.
We can use include to get events and their bookings together.

Example:

```typescript
const events = await this.prisma.event.findMany({
  include: {
    bookings: true,
  },
});