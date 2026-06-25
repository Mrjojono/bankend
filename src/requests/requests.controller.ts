import {
  BadRequestException,
  Controller,
  ForbiddenException,
  Get,
  Param,
  Patch,
  Post,
  Query,
  Req,
  UseGuards,
  Body,
} from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { RolesGuard } from '../auth/roles.guard';
import { Roles } from '../auth/roles.decorator';
import { RequestsService } from './requests.service';
import type { RequestWithUser } from '../auth/auth.types';
import { OptionalJwtAuthGuard } from '../auth/optional-jwt-auth.guard';
import { CreateRequestDto, UpdateRequestStatusDto } from '../common/dto';

@Controller('requests')
export class RequestsController {
  constructor(private service: RequestsService) {}

  @Get()
  @UseGuards(AuthGuard('jwt'), RolesGuard)
  @Roles('ADMIN')
  list(@Query('status') status?: string, @Query('q') q?: string) {
    return this.service.list({ status, q });
  }

  @Get('mine')
  @UseGuards(AuthGuard('jwt'))
  listMine(@Req() req: RequestWithUser) {
    if (!req.user?.id) {
      throw new ForbiddenException('Forbidden');
    }
    return this.service.listMine(req.user.id);
  }

  @Get(':id')
  @UseGuards(AuthGuard('jwt'), RolesGuard)
  @Roles('ADMIN')
  get(@Param('id') id: string) {
    return this.service.get(id);
  }

  @Post()
  @UseGuards(OptionalJwtAuthGuard)
  create(@Req() req: RequestWithUser, @Body() body: CreateRequestDto) {
    return this.service.create(body, req.user?.id);
  }

  @Patch(':id/status')
  @UseGuards(AuthGuard('jwt'), RolesGuard)
  @Roles('ADMIN')
  updateStatus(@Param('id') id: string, @Body() body: UpdateRequestStatusDto) {
    return this.service.updateStatus(id, body.status);
  }
}
