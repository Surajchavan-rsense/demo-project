import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity()
export class Student {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  program: string;

  @Column()
  firstname: string;

  @Column()
  middlename: string;

  @Column()
  lastname: string;

  @Column()
  gender: string;

  @Column({ nullable: true })
  mobileNumber: string;

  @Column()
  registrationyear: string;

  @Column()
  admitto: string;

  @Column({ type: 'date', nullable: true })
  admissiondate: string;

  @Column()
  admissiontype: string;

  @Column({ unique: true })
  email: string;
}
