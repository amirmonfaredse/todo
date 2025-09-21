import { Module } from '@nestjs/common';
import { DataBaseService } from './data.service';

@Module({
  imports: [],
  providers: [DataBaseService],
  exports: [DataBaseService],
})
export class DataModule {}
