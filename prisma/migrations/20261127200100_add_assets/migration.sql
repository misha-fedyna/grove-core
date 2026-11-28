-- CreateEnum
CREATE TYPE "AssetKind" AS ENUM ('CARD', 'CASH', 'SAVINGS_ACCOUNT', 'TERM_DEPOSIT', 'BROKERAGE', 'BONDS', 'CRYPTO', 'APARTMENT', 'HOUSE', 'LAND');

-- CreateTable
CREATE TABLE "assets" (
    "id" UUID NOT NULL,
    "profile_id" UUID NOT NULL,
    "name" TEXT NOT NULL,
    "kind" "AssetKind" NOT NULL,
    "currency" "Currency" NOT NULL,
    "balance" BIGINT NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "assets_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "assets_profile_id_idx" ON "assets"("profile_id");

-- AddForeignKey
ALTER TABLE "assets" ADD CONSTRAINT "assets_profile_id_fkey" FOREIGN KEY ("profile_id") REFERENCES "profiles"("id") ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE "assets" ENABLE ROW LEVEL SECURITY