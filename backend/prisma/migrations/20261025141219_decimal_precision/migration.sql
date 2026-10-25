-- AlterTable
ALTER TABLE "Deposit" ALTER COLUMN "amount" SET DATA TYPE DECIMAL(14,2),
ALTER COLUMN "annualInterestRate" SET DATA TYPE DECIMAL(5,2);

-- AlterTable
ALTER TABLE "SavingsAccountRate" ALTER COLUMN "annualInterestRate" SET DATA TYPE DECIMAL(5,2);

-- AlterTable
ALTER TABLE "SavingsAccountTransaction" ALTER COLUMN "amount" SET DATA TYPE DECIMAL(14,2);

