import { Injectable, Logger } from "@nestjs/common";
import { DataBaseService } from "src/data/data.service";
import { User } from "src/data/models/User";
import { PostUserDTO } from "src/dto/user/post.user";
import { PutUserDTO } from "src/dto/user/put.user.dto";
import { Repository } from "typeorm";
const bcrypt = require("bcryptjs");

@Injectable()
export class UserService {
  private readonly logger = new Logger(UserService.name);
  private user: Repository<User>;

  constructor(private readonly dataBase: DataBaseService) {
    this.user = this.dataBase.getRepository(User);
  }
  async findUsers(): Promise<any> {
    return await this.user.find();
  }
  async findUser(id: string): Promise<any> {
    return await this.user.findOneBy({ id });
  }
  async findUserByUserName(username: string): Promise<any> {
    return await this.user.findOneBy({ username });
  }
  async createUser(createUserDto: PostUserDTO): Promise<any> {
    const user = new User();
    user.username = createUserDto.username;
    const hash = bcrypt.hashSync(createUserDto.password, 10);
    user.password = hash;
    user.firstName = createUserDto.firstName;
    user.lastName = createUserDto.lastName;
    return await this.user.save(user);
  }
  async updateUser(updateUserDto: PutUserDTO, id: string): Promise<any> {
    const user = await this.findUser(id);
    user.username = updateUserDto.username;
    const hash = bcrypt.hashSync(updateUserDto.password, 10);
    user.password = hash;
    user.firstName = updateUserDto.firstName;
    user.lastName = updateUserDto.lastName;
    return await this.user.save(user);
  }
  async deleteUser(id: string): Promise<any> {
    return await this.user.delete(id);
  }
}
