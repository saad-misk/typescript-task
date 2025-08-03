import {User} from "../models/User"
import { BaseRepository} from "./BaseRepository"

const users: User[] = [
    {id: "1", name:"ahmad", email:"ahmad@test.com", phoneNumber:"123", gender: "male", age: 25},
    {id: "2", name:"moh", email:"moh@test.com", phoneNumber:"123", gender: "male", age: 25}
    
]

export class UserRepository extends BaseRepository<User> {
  constructor() {
    super(users);
  }
}