import { Booking } from "../models/Booking";
import { BaseRepository } from "./BaseRepository";

const bookings: Booking[] = [
  { id: "b1", userId: "u1", courseId: "c1", date: "2025-08-01" },
  { id: "b2", userId: "u2", courseId: "c2", date: "2025-08-02" },
];

export class BookingRepository extends BaseRepository<Booking> {
  constructor() {
    super(bookings);
  }
}
