/*
  Warnings:

  - You are about to drop the column `amount` on the `SavingsAccount` table. All the data in the column will be lost.
  - You are about to drop the column `annualInterestRate` on the `SavingsAccount` table. All the data in the column will be lost.

*/
-- CreateEnum
CREATE TYPE "SavingsAccountCapitalizationFreq" AS ENUM ('DAILY', 'MONTHLY');

-- CreateEnum
CREATE TYPE "SavingsAccountTransactionType" AS ENUM ('CONTRIBUTION', 'WITHDRAWAL');

-- AlterTable
ALTER TABLE "SavingsAccount" DROP COLUMN "amount",
DROP COLUMN "annualInterestRate",
ADD COLUMN     "capitalization" "SavingsAccountCapitalizationFreq" NOT NULL DEFAULT 'MONTHLY',
ADD COLUMN     "capitalizationDay" INTEGER;

-- CreateTable
CREATE TABLE "SavingsAccountTransaction" (
    "id" TEXT NOT NULL,
    "investmentId" TEXT NOT NULL,
    "type" "SavingsAccountTransactionType" NOT NULL,
    "amount" DECIMAL(65,30) NOT NULL,
    "date" DATE NOT NULL,

    CONSTRAINT "SavingsAccountTransaction_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "SavingsAccountRate" (
    "id" TEXT NOT NULL,
    "investmentId" TEXT NOT NULL,
    "annualInterestRate" DECIMAL(65,30) NOT NULL,
    "validFrom" DATE NOT NULL,

    CONSTRAINT "SavingsAccountRate_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "SavingsAccountTransaction_investmentId_date_idx" ON "SavingsAccountTransaction"("investmentId", "date");

-- CreateIndex
CREATE UNIQUE INDEX "SavingsAccountRate_investmentId_validFrom_key" ON "SavingsAccountRate"("investmentId", "validFrom");

-- AddForeignKey
ALTER TABLE "SavingsAccountTransaction" ADD CONSTRAINT "SavingsAccountTransaction_investmentId_fkey" FOREIGN KEY ("investmentId") REFERENCES "SavingsAccount"("investmentId") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "SavingsAccountRate" ADD CONSTRAINT "SavingsAccountRate_investmentId_fkey" FOREIGN KEY ("investmentId") REFERENCES "SavingsAccount"("investmentId") ON DELETE CASCADE ON UPDATE CASCADE;
