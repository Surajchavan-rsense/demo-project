// import { Injectable, NotFoundException } from '@nestjs/common';
// import { InjectRepository } from '@nestjs/typeorm';
// import { Repository } from 'typeorm';
// import { Student } from './student.entity';
// import { CreateStudentDto } from './student.dto';
// import { PrismaService } from 'src/prisma/prisma.service';

// @Injectable()
// export class StudentService {
//   constructor(private prisma: PrismaService) {}

//   async create(data: CreateStudentDto): Promise<Student> {
//     const student = this.studentRepo.create(data);
//     return this.studentRepo.save(student);
//   }

//   async findAll(): Promise<Student[]> {
//     return this.studentRepo.find();
//   }

//   async findOne(id: number): Promise<Student> {
//     const student = await this.studentRepo.findOne({ where: { id } });
//     if (!student) throw new NotFoundException(`Student #${id} not found`);
//     return student;
//   }

//   async update(id: number, data: Partial<Student>): Promise<Student> {
//     const student = await this.findOne(id);
//     Object.assign(student, data);
//     return this.studentRepo.save(student);
//   }

//   async remove(id: number): Promise<{ message: string }> {
//     await this.studentRepo.delete(id);
//     return { message: `Student with id ${id} has been deleted` };
//   }
// }

import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { CreateStudentDto } from './student.dto';
import { Student } from '@prisma/client';

@Injectable()
export class StudentService {
  constructor(private prisma: PrismaService) {}

  async create(data: CreateStudentDto): Promise<Student> {
    return await this.prisma.student.create({ data });
  }

  async findAll(): Promise<Student[]> {
    // eslint-disable-next-line @typescript-eslint/no-unsafe-return
    return await this.prisma.student.findMany();
  }

  async findOne(id: string): Promise<Student> {
    const student = await this.prisma.student.findUnique({
      where: { id: Number(id) }, // convert string to number
    });

    if (!student) {
      throw new NotFoundException(`Student with ID ${id} not found`);
    }

    return student; // now always returns Student, never null
  }

  // Update student
  async update(id: string, data: Partial<Student>): Promise<Student> {
    return this.prisma.student.update({
      where: { id: Number(id) }, // convert string to number
      data,
    });
  }

  // Delete student
  async remove(id: string): Promise<{ message: string }> {
    await this.prisma.student.delete({
      where: { id: Number(id) }, // convert string to number
    });
    return { message: 'Student deleted successfully' };
  }
}
