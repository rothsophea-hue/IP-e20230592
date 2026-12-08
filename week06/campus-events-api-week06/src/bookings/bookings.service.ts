import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { EventsService } from '../events/events.service.js';
import { Booking } from './booking.entity.js';
import { CreateBookingDto } from './dto/create-booking.dto.js';

@Injectable()
export class BookingsService {
  private bookings: Booking[] = [];
  private nextId = 1;

  constructor(private readonly eventsService: EventsService) {}

  findAll(): Booking[] {
    return this.bookings;
  }

  findByEvent(eventId: number): Booking[] {
    this.eventsService.findOne(eventId);
    return this.bookings.filter((b) => b.eventId === eventId);
  }

  create(eventId: number, dto: CreateBookingDto): Booking {
    const event = this.eventsService.findOne(eventId);
    const left = event.capacity - event.booked;

    if (dto.seats > left) {
      throw new ConflictException(`Only ${left} seat(s) left`);
    }

    event.booked += dto.seats;

    const booking: Booking = {
      id: this.nextId++,
      eventId,
      name: dto.name,
      email: dto.email,
      seats: dto.seats,
      createdAt: new Date().toISOString(),
    };

    this.bookings.push(booking);
    return booking;
  }

  remove(id: number): void {
    const index = this.bookings.findIndex((b) => b.id === id);
    if (index === -1) {
      throw new NotFoundException(`Booking ${id} not found`);
    }

    const booking = this.bookings[index];
    const event = this.eventsService.findOne(booking.eventId);
    event.booked = Math.max(0, event.booked - booking.seats);

    this.bookings.splice(index, 1);
  }
}
