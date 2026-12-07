-- CreateEnum
CREATE TYPE "CashflowType" AS ENUM ('INCOME', 'EXPENSE');

-- CreateEnum
CREATE TYPE "CashflowCategory" AS ENUM ('SALARY', 'FREELANCE', 'RENTAL', 'OTHER_INCOME', 'HOUSING', 'FOOD', 'TRANSPORT', 'UTILITIES', 'HEALTH', 'SHOPPING', 'LEISURE', 'OTHER_EXPENSE');

-- CreateTable
CREATE TABLE "cashflow_lines" (
    "id" UUID NOT NULL,
    "profile_id" UUID NOT NULL,
    "type" "CashflowType" NOT NULL,
    "category" "CashflowCategory" NOT NULL,
    "name" TEXT NOT NULL,
    "currency" "Currency" NOT NULL,
    "month" DATE NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "cashflow_lines_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "cashflow_records" (
    "id" UUID NOT NULL,
    "line_id" UUID NOT NULL,
    "amount" BIGINT NOT NULL,
    "date" DATE NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "cashflow_records_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "cashflow_lines_profile_id_month_idx" ON "cashflow_lines"("profile_id", "month");

-- CreateIndex
CREATE INDEX "cashflow_records_line_id_idx" ON "cashflow_records"("line_id");

-- AddForeignKey
ALTER TABLE "cashflow_lines" ADD CONSTRAINT "cashflow_lines_profile_id_fkey" FOREIGN KEY ("profile_id") REFERENCES "profiles"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "cashflow_records" ADD CONSTRAINT "cashflow_records_line_id_fkey" FOREIGN KEY ("line_id") REFERENCES "cashflow_lines"("id") ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE "cashflow_lines" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "cashflow_records" ENABLE ROW LEVEL SECURITY;
