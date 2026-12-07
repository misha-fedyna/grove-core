-- CreateTable
CREATE TABLE "cashflow_debt_payments" (
    "id" UUID NOT NULL,
    "profile_id" UUID NOT NULL,
    "month" DATE NOT NULL,
    "amount" BIGINT NOT NULL,
    "debts_count" INTEGER NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "cashflow_debt_payments_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "cashflow_debt_payments_profile_id_month_key" ON "cashflow_debt_payments"("profile_id", "month");

-- AddForeignKey
ALTER TABLE "cashflow_debt_payments" ADD CONSTRAINT "cashflow_debt_payments_profile_id_fkey" FOREIGN KEY ("profile_id") REFERENCES "profiles"("id") ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE "cashflow_debt_payments" ENABLE ROW LEVEL SECURITY;
