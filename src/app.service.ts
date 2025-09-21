import { Injectable, Logger } from "@nestjs/common";
import { DataBaseService } from "./data/data.service";
import { PostTodoDTO } from "./dto/post.todo.dto";
import { Todo } from "./data/models/Todo";
import { PutTodoDTO } from "./dto/put.todo.dto";
import { Repository } from "typeorm";

@Injectable()
export class AppService {
  private readonly logger = new Logger(AppService.name);
  private todo: Repository<Todo>;
  constructor(private readonly dataBase: DataBaseService) {
    this.todo = this.dataBase.getRepository(Todo);
  }

  async findTodos(): Promise<any> {
    return await this.todo.find();
  }
  async findTodo(id: string): Promise<any> {
    return await this.todo.findOneBy({ id: id });
  }
  async createTodo(createTodoDto: PostTodoDTO): Promise<any> {
    const todo = new Todo();
    todo.name = createTodoDto.name;
    todo.description = createTodoDto.description;
    todo.isDone = createTodoDto.isDone;
    return await this.todo.save(todo);
  }
  async updateTodo(updateTodo: PutTodoDTO, id: string): Promise<any> {
    const todo = await this.findTodo(id);
    todo.name = updateTodo.name;
    todo.description = updateTodo.description;
    todo.isDone = updateTodo.isDone;

    return await this.todo.save(todo);
  }
  async deleteTodo(id: string): Promise<any> {
    return await this.todo.delete(id);
  }
}
