import {
  Controller,
  Post,
  Get,
  Body,
  Param,
  Put,
  Delete,
} from '@nestjs/common';
import { StudentService } from './student.service';
import { CreateStudentDto } from './student.dto';
// import { Student } from './student.entity';
// student.controller.ts
import { Student } from '@prisma/client'; // ✅ same import

@Controller('students')
export class StudentController {
  constructor(private readonly studentService: StudentService) {}

  @Post()
  create(@Body() data: CreateStudentDto) {
    console.log(data);
    return this.studentService.create(data);
  }

  @Get()
  findAll() {
    return this.studentService.findAll();
  }

  @Get(':id')
  async findOne(@Param('id') id: string): Promise<Student> {
    return this.studentService.findOne(id); // pass id as string
  }

  @Put(':id')
  async update(
    @Param('id') id: string,
    @Body() data: Partial<Student>,
  ): Promise<Student> {
    return this.studentService.update(id, data);
  }

  @Delete(':id')
  async remove(@Param('id') id: string) {
    return this.studentService.remove(id);
  }
}
