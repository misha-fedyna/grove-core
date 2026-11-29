-- CreateEnum
CREATE TYPE "DebtKind" AS ENUM ('CREDIT_CARD', 'INSTALLMENTS', 'CONSUMER_LOAN', 'CAR_LOAN', 'STUDENT_LOAN', 'MORTGAGE', 'PERSONAL_LOAN');

-- CreateTable
CREATE TABLE "debts" (
    "id" UUID NOT NULL,
    "profile_id" UUID NOT NULL,
    "name" TEXT NOT NULL,
    "kind" "DebtKind" NOT NULL,
    "currency" "Currency" NOT NULL,
    "balance" BIGINT NOT NULL,
    "interest_rate" INTEGER,
    "monthly_payment" BIGINT,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "debts_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "debts_profile_id_idx" ON "debts"("profile_id");

-- AddForeignKey
ALTER TABLE "debts" ADD CONSTRAINT "debts_profile_id_fkey" FOREIGN KEY ("profile_id") REFERENCES "profiles"("id") ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE "debts" ENABLE ROW LEVEL SECURITY;