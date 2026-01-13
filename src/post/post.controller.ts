import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  Request,
  UseGuards,
} from '@nestjs/common';
import { JwtAuthGuard } from 'src/auth/jwt-auth.guard';
import { PostService } from './post.service';
import { CreatePostDto } from './dto/create-post.dto';
import { UpdatePostDto } from './dto/update-post.dto';

@Controller('post')
@UseGuards(JwtAuthGuard)
export class PostController {
  constructor(private readonly postService: PostService) {}

  @Post()
  create(@Request() req, @Body() createPostDto: CreatePostDto) {
    return this.postService.create(req.user.userId, createPostDto);
  }

  @Get('/')
  findAll(@Request() req) {
    return this.postService.findAll(req.user.userId);
  }

  @Get('/:id')
  findOne(@Request() req, @Param('id') id: string) {
    return this.postService.findOne(req.user.userId, Number(id));
  }

  @Patch('/:id')
  update(
    @Request() req,
    @Param('id') id: string,
    @Body() updatePostDto: UpdatePostDto,
  ) {
    return this.postService.update(req.user.userId, Number(id), updatePostDto);
  }

  @Delete('/:id')
  remove(@Request() req, @Param('id') id: string) {
    return this.postService.remove(req.user.userId, Number(id));
  }
}
