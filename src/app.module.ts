import { Module } from '@nestjs/common';
// import { TypeOrmModule } from '@nestjs/typeorm';
// import { ConfigModule } from '@nestjs/config';
import { StudentModule } from './student/student.module';
// import { Student } from './student/student.entity';
import { PrismaModule } from './prisma/prisma.module';

@Module({
  imports: [
    // TypeOrmModule.forRoot({
    //   type: 'postgres',
    //   host: 'localhost',
    //   port: 5432,
    //   username: 'postgres',
    //   password: 'suraj123',
    //   database: 'admission',
    //   entities: [Student],
    //   synchronize: true,
    //   logging: true,
    //   logger: 'advanced-console',
    // }),
    StudentModule,
    PrismaModule,
  ],
})
export class AppModule {}
