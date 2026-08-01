import { CallHandler, ExecutionContext, Injectable, NestInterceptor } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { API_RESPONSE_KEY } from '../decorators/api-response.decorator';
import { MESSAGES } from '../constants/message.constants';

@Injectable()
export class ResponseInterceptor implements NestInterceptor {
  constructor(private readonly reflector: Reflector) {}

  intercept(context: ExecutionContext, next: CallHandler): Observable<unknown> {
    const message = this.reflector.get<string>(API_RESPONSE_KEY, context.getHandler());

    return next.handle().pipe(
      map((data: unknown) => {
        if (typeof message === 'string' && message.length > 0) {
          return { success: true, message, data };
        }
        return { success: true, data };
      }),
    );
  }
}
