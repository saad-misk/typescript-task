import { UserRepository } from "./repositories/UserRepository";
import { CourseRepository } from "./repositories/CourseRepository";
import { BookingRepository } from "./repositories/BookingRepository";

async function test() {
  const userRepo = new UserRepository();
  const courseRepo = new CourseRepository();
  const bookingRepo = new BookingRepository();

  console.log("=== Users ===");
  console.log(await userRepo.getAll());
  console.log(await userRepo.getById("u1"));
  console.log(await userRepo.findBy({ name: "Alice" }));

  await userRepo.create({ id: "u3", name: "Charlie", email: "charlie@example.com", age: 10, phoneNumber:"1", gender:"m" });
  console.log(await userRepo.getAll());

  await userRepo.update({ id: "u3", name: "Chuck", email: "chuck@example.com", phoneNumber:"1", gender:"m",age:10 });
  console.log(await userRepo.getById("u3"));

  await userRepo.delete("u3");
  console.log(await userRepo.getAll());

  console.log("\n=== Courses ===");
  console.log(await courseRepo.getAll());

  console.log("\n=== Bookings ===");
  console.log(await bookingRepo.getAll());
}

test();
