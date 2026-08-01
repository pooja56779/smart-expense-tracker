import { Injectable } from '@nestjs/common';

@Injectable()
export class UuidService {
  generate() {
    return `${Date.now()}-${Math.random().toString(16).slice(2)}`;
  }
}
