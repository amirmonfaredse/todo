import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Put,
} from "@nestjs/common";
import { UserService } from "./user.service";
import { PostUserDTO } from "src/dto/user/post.user";
import { PutUserDTO } from "src/dto/user/put.user.dto";

@Controller("users")
export class UserController {
  constructor(private readonly userService: UserService) {}

  @Get()
  async getUsers(): Promise<any> {
    return await this.userService.findUsers();
  }
  @Get(":id")
  async getUser(@Param("id") id: string): Promise<any> {
    return await this.userService.findUser(id);
  }
  @Post()
  async createUser(@Body() createUserDto: PostUserDTO): Promise<any> {
    return await this.userService.createUser(createUserDto);
  }
  @Put(":id")
  async putUser(
    @Param("id") id: string,
    @Body() updateUserDto: PutUserDTO
  ): Promise<any> {
    return this.userService.updateUser(updateUserDto, id);
  }
  @Delete(":id")
  async deleteUser(@Param("id") id: string): Promise<any> {
    return await this.userService.deleteUser(id);
  }
}
