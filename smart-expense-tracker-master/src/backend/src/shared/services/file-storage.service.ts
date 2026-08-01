import { Injectable } from '@nestjs/common';

@Injectable()
export class FileStorageService {
  saveFile(fileName: string) {
    return { fileName, saved: true };
  }
}
