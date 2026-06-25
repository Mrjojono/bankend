import { Module } from '@nestjs/common';
import { UsersModule } from '../users/users.module';
import { OptionalJwtAuthGuard } from '../auth/optional-jwt-auth.guard';
import { RequestsController } from './requests.controller';
import { RequestsService } from './requests.service';

@Module({
  imports: [UsersModule],
  controllers: [RequestsController],
  providers: [RequestsService, OptionalJwtAuthGuard],
})
export class RequestsModule {}
