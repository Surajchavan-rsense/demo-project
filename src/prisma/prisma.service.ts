import { Injectable } from '@nestjs/common';
//import { ConfigService } from '@nestjs/config';
import { PrismaClient } from '@prisma/client';
@Injectable()
export class PrismaService extends PrismaClient {
  constructor() {
    // eslint-disable-next-line @typescript-eslint/no-unsafe-call
    super({
      datasources: {
        db: {
          //   url: config.get('DATABASE_URL'),
          url: 'postgresql://postgres:suraj123@localhost:5432/admission?schema=public',
        },
      },
    });
  }
}
