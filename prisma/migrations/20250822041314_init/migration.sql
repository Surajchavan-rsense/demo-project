/*
  Warnings:

  - You are about to drop the column `admissiondate` on the `Student` table. All the data in the column will be lost.
  - You are about to drop the column `admissiontype` on the `Student` table. All the data in the column will be lost.
  - You are about to drop the column `admitto` on the `Student` table. All the data in the column will be lost.
  - You are about to drop the column `middlename` on the `Student` table. All the data in the column will be lost.
  - You are about to drop the column `registrationyear` on the `Student` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "public"."Student" DROP COLUMN "admissiondate",
DROP COLUMN "admissiontype",
DROP COLUMN "admitto",
DROP COLUMN "middlename",
DROP COLUMN "registrationyear",
ADD COLUMN     "admissionDate" TEXT,
ADD COLUMN     "admissionType" TEXT,
ADD COLUMN     "admitTo" TEXT,
ADD COLUMN     "middleName" TEXT,
ADD COLUMN     "registrationYear" TEXT;
