import {
  Injectable,
  InternalServerErrorException,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { v2 as cloudinary } from 'cloudinary';
import * as fs from 'fs';

@Injectable()
export class FileUploadService {
  constructor(private prisma: PrismaService) {
    cloudinary.config({
      cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
      api_key: process.env.CLOUDINARY_API_KEY,
      api_secret: process.env.CLOUDINARY_API_SECRET,
    });
  }

  async uploadFile(file: Express.Multer.File, postId: number) {
    try {
      const result = await this.uploadToCloudinary(file.path);

      const uploadedFile = await this.prisma.file.create({
        data: {
          filename: file.originalname,
          url: result.secure_url,
          publicId: result.public_id,
          mimeType: file.mimetype,
          size: file.size,
          post: {
            connect: { id: postId }, // REQUIRED relation
          },
        },
      });

      fs.unlinkSync(file.path);
      return uploadedFile;
    } catch (error) {
      // Delete the file if the upload fails
      if (file.path && fs.existsSync(file.path)) {
        fs.unlinkSync(file.path);
      }
      throw new InternalServerErrorException('File upload failed');
    }
  }

  private uploadToCloudinary(filePath: string): Promise<any> {
    return new Promise((resolve, reject) => {
      cloudinary.uploader.upload(filePath, (error, result) => {
        if (error) {
          reject(error);
        } else {
          resolve(result);
        }
      });
    });
  }

  async deleteFile(fileId: string) {
    try {
      const file = await this.prisma.file.findUnique({
        where: { id: fileId },
      });

      if (!file) {
        throw new NotFoundException('File not found');
      }

      await cloudinary.uploader.destroy(file.publicId);

      await this.prisma.file.delete({
        where: { id: fileId },
      });

      return { message: 'File deleted successfully' };
    } catch (error) {
      // 👇 rethrow known HTTP exceptions
      if (error instanceof NotFoundException) {
        throw error;
      }

      throw new InternalServerErrorException('File deletion failed');
    }
  }
}
