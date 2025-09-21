import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Put,
} from "@nestjs/common";
import { AppService } from "./app.service";
import { PostTodoDTO } from "./dto/post.todo.dto";
import { PutTodoDTO } from "./dto/put.todo.dto";

@Controller("todos")
export class AppController {
  constructor(private readonly todoService: AppService) {}

  @Get()
  async getTodos(): Promise<any> {
    return await this.todoService.findTodos();
  }
  @Get(":id")
  async getTodo(@Param("id") id: string): Promise<any> {
    return await this.todoService.findTodo(id);
  }
  @Post()
  async postTodo(@Body() createTodoDto: PostTodoDTO): Promise<any> {
    return await this.todoService.createTodo(createTodoDto);
  }
  @Put(":id")
  async putTodo(
    @Param("id") id: string,
    @Body() updateTodoDto: PutTodoDTO
  ): Promise<any> {
    return await this.todoService.updateTodo(updateTodoDto, id);
  }
  @Delete(":id")
  async deleteTodo(@Param("id") id: string): Promise<any> {
    return await this.todoService.deleteTodo(id);
  }
}
