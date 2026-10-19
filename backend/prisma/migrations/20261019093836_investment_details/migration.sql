/*
  Warnings:

  - The primary key for the `Deposit` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - You are about to drop the column `compoundFreq` on the `Deposit` table. All the data in the column will be lost.
  - You are about to drop the column `id` on the `Deposit` table. All the data in the column will be lost.

*/
-- AlterEnum
ALTER TYPE "InvestmentType" ADD VALUE 'SAVINGS_ACCOUNT';

-- DropIndex
DROP INDEX "Deposit_investmentId_key";

-- AlterTable
ALTER TABLE "Deposit" DROP CONSTRAINT "Deposit_pkey",
DROP COLUMN "compoundFreq",
DROP COLUMN "id",
ALTER COLUMN "periodType" SET DEFAULT 'MONTHS',
ADD CONSTRAINT "Deposit_pkey" PRIMARY KEY ("investmentId");

-- DropEnum
DROP TYPE "DepositCompoundFreq";

-- CreateTable
CREATE TABLE "SavingsAccount" (
    "investmentId" TEXT NOT NULL,
    "amount" DECIMAL(65,30) NOT NULL,
    "annualInterestRate" DECIMAL(65,30) NOT NULL,
    "startDate" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "SavingsAccount_pkey" PRIMARY KEY ("investmentId")
);

-- AddForeignKey
ALTER TABLE "SavingsAccount" ADD CONSTRAINT "SavingsAccount_investmentId_fkey" FOREIGN KEY ("investmentId") REFERENCES "Investment"("id") ON DELETE CASCADE ON UPDATE CASCADE;
