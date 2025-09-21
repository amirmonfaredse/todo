import { Module } from "@nestjs/common";
import "reflect-metadata";
import { AppController } from "./app.controller";
import { AppService } from "./app.service";
import { UserModule } from "./user/user.module";
import { DataModule } from "./data/data.module";
import { AuthModule } from "./auth/auth.module";
@Module({
  imports: [DataModule, UserModule, AuthModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
