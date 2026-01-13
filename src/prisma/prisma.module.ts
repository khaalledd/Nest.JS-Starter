import { Global, Module } from '@nestjs/common';
import { PrismaService } from './prisma.service';

// Making the PrismaService globally available
@Global()
@Module({
  providers: [PrismaService],
  // Exporting the PrismaService to be used in other modules
  exports: [PrismaService],
})
export class PrismaModule {}
