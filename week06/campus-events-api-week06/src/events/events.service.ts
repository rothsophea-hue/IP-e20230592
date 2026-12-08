import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateEventDto } from './dto/create-event.dto.js';
import { ListEventsQuery } from './dto/list-events.query.js';
import { UpdateEventDto } from './dto/update-event.dto.js';
import { CampusEvent } from './event.entity.js';
import { seedEvents } from './seed.js';

@Injectable()
export class EventsService {
  private events: CampusEvent[] = seedEvents();

  private nextId = this.events.reduce((max, e) => Math.max(max, e.id), 0) + 1;

  findAll(query: ListEventsQuery = {}): CampusEvent[] {
    let result = this.events;
    if (query.category) {
      result = result.filter((e) => e.category === query.category);
    }
    if (query.search) {
      const q = query.search.toLowerCase();
      result = result.filter(
        (e) =>
          e.title.toLowerCase().includes(q) ||
          e.location.toLowerCase().includes(q) ||
          e.description.toLowerCase().includes(q),
      );
    }
    return result;
  }

  findOne(id: number): CampusEvent {
    const event = this.events.find((e) => e.id === id);
    if (!event) {
      throw new NotFoundException(`Event ${id} not found`);
    }
    return event;
  }

  create(dto: CreateEventDto): CampusEvent {
    const event: CampusEvent = {
      id: this.nextId++,
      title: dto.title,
      category: dto.category,
      startsAt: dto.startsAt,
      location: dto.location,
      capacity: dto.capacity,
      booked: 0,
      description: dto.description ?? '',
    };
    this.events.push(event);
    return event;
  }

  update(id: number, dto: UpdateEventDto): CampusEvent {
    const event = this.findOne(id);
    for (const [key, value] of Object.entries(dto)) {
      if (value !== undefined) {
        (event as unknown as Record<string, unknown>)[key] = value;
      }
    }
    return event;
  }

  remove(id: number): void {
    const index = this.events.findIndex((e) => e.id === id);
    if (index === -1) {
      throw new NotFoundException(`Event ${id} not found`);
    }
    this.events.splice(index, 1);
  }
}
