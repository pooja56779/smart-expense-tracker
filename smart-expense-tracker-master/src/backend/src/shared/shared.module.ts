import { Module } from '@nestjs/common';
import { AppLoggerService } from './services/logger.service';
import { FileStorageService } from './services/file-storage.service';
import { UuidService } from './services/uuid.service';

@Module({
  providers: [AppLoggerService, FileStorageService, UuidService],
  exports: [AppLoggerService, FileStorageService, UuidService],
})
export class SharedModule {}
