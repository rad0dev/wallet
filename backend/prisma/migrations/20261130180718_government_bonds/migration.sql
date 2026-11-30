-- CreateEnum
CREATE TYPE "GovernmentBondKind" AS ENUM ('TOS', 'EDO', 'COI');

-- AlterEnum
ALTER TYPE "InvestmentType" ADD VALUE 'GOVERNMENT_BOND';

-- CreateTable
CREATE TABLE "GovernmentBond" (
    "investmentId" TEXT NOT NULL,
    "kind" "GovernmentBondKind" NOT NULL,
    "quantity" INTEGER NOT NULL,
    "startDate" DATE NOT NULL,
    "annualInterestRates" DECIMAL(5,2)[],

    CONSTRAINT "GovernmentBond_pkey" PRIMARY KEY ("investmentId")
);

-- AddForeignKey
ALTER TABLE "GovernmentBond" ADD CONSTRAINT "GovernmentBond_investmentId_fkey" FOREIGN KEY ("investmentId") REFERENCES "Investment"("id") ON DELETE CASCADE ON UPDATE CASCADE;
