import { Course } from "../models/Course";
import { BaseRepository } from "./BaseRepository";

const courses: Course[] = [
  { id: "c1", title: "TypeScript Basics", description: "Learn TS from scratch", instructorName: "me" },
  { id: "c2", title: "Advanced TS", description: "Deep dive into generics and more", instructorName: "me" },
];

export class CourseRepository extends BaseRepository<Course> {
  constructor() {
    super(courses);
  }
}
