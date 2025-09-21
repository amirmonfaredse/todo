import { Injectable, OnModuleDestroy, OnModuleInit } from "@nestjs/common";
import { DataSource, EntityTarget, ObjectLiteral, Repository } from "typeorm";
import { Todo } from "./models/Todo";
import { User } from "./models/User";

@Injectable()
export class DataBaseService implements OnModuleInit, OnModuleDestroy {
  private datasource: DataSource;

  constructor() {
    this.datasource = new DataSource({
      type: "postgres",
      host: "localhost",
      port: 5432,
      username: "postgres",
      password: "amirreza79",
      database: "todo",
      entities: [Todo, User],
      synchronize: true,
      logging: false,
    });
  }
  public getRepository<T extends ObjectLiteral>(
    Entity: EntityTarget<T>
  ): Repository<T> {
    return this.datasource.getRepository(Entity);
  }
  public get manager() {
    return this.datasource.manager;
  }
  async onModuleInit() {
    await this.datasource.initialize();
  }
  async onModuleDestroy() {
    await this.datasource.destroy();
  }
}
