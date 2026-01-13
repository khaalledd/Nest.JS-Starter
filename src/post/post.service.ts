import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { CreatePostDto } from './dto/create-post.dto';
import { UpdatePostDto } from './dto/update-post.dto';

@Injectable()
export class PostService {
  constructor(private prisma: PrismaService) {}

  async create(userId: number, createPostDto: CreatePostDto) {
    return this.prisma.post.create({
      data: {
        ...createPostDto,
        authorId: userId,
      },
    });
  }

  async findAll(userId: number) {
    return this.prisma.post.findMany({
      where: { authorId: userId },
    });
  }

  async findOne(userId: number, postId: number) {
    const post = await this.prisma.post.findUnique({
      where: { id: postId, authorId: userId },
    });
    if (!post) {
      throw new NotFoundException('Post not found');
    }
    return post;
  }

  async remove(userId: number, postId: number) {
    await this.findOne(userId, postId);
    return this.prisma.post.delete({
      where: { id: postId },
    });
  }

  async update(userId: number, postId: number, updatePostDto: UpdatePostDto) {
    await this.findOne(userId, postId);
    return this.prisma.post.update({
      where: { id: postId },
      data: updatePostDto,
    });
  }
}
