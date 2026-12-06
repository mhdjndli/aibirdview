-- CreateEnum
CREATE TYPE "SubscriberStatus" AS ENUM ('PENDING', 'ACTIVE', 'UNSUBSCRIBED');

-- CreateEnum
CREATE TYPE "ReviewOrderStatus" AS ENUM ('PAID', 'PUBLISHED', 'REFUNDED');

-- CreateTable
CREATE TABLE "DailyStat" (
    "day" DATE NOT NULL,
    "kind" TEXT NOT NULL,
    "key" TEXT NOT NULL,
    "count" INTEGER NOT NULL DEFAULT 0,

    CONSTRAINT "DailyStat_pkey" PRIMARY KEY ("day","kind","key")
);

-- CreateTable
CREATE TABLE "Subscriber" (
    "id" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "status" "SubscriberStatus" NOT NULL DEFAULT 'PENDING',
    "source" TEXT,
    "token" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "confirmSentAt" TIMESTAMP(3),
    "confirmedAt" TIMESTAMP(3),
    "unsubscribedAt" TIMESTAMP(3),

    CONSTRAINT "Subscriber_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ReviewOrder" (
    "id" TEXT NOT NULL,
    "toolId" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "amountCents" INTEGER NOT NULL,
    "status" "ReviewOrderStatus" NOT NULL DEFAULT 'PAID',
    "stripeSessionId" TEXT NOT NULL,
    "stripePaymentIntentId" TEXT,
    "postSlug" TEXT,
    "paidAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "publishedAt" TIMESTAMP(3),
    "refundedAt" TIMESTAMP(3),

    CONSTRAINT "ReviewOrder_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "DailyStat_kind_key_idx" ON "DailyStat"("kind", "key");

-- CreateIndex
CREATE UNIQUE INDEX "Subscriber_email_key" ON "Subscriber"("email");

-- CreateIndex
CREATE UNIQUE INDEX "Subscriber_token_key" ON "Subscriber"("token");

-- CreateIndex
CREATE INDEX "Subscriber_status_idx" ON "Subscriber"("status");

-- CreateIndex
CREATE UNIQUE INDEX "ReviewOrder_stripeSessionId_key" ON "ReviewOrder"("stripeSessionId");

-- CreateIndex
CREATE INDEX "ReviewOrder_status_idx" ON "ReviewOrder"("status");

-- CreateIndex
CREATE INDEX "ReviewOrder_toolId_idx" ON "ReviewOrder"("toolId");

-- CreateIndex
CREATE INDEX "ReviewOrder_postSlug_idx" ON "ReviewOrder"("postSlug");

-- AddForeignKey
ALTER TABLE "ReviewOrder" ADD CONSTRAINT "ReviewOrder_toolId_fkey" FOREIGN KEY ("toolId") REFERENCES "Tool"("id") ON DELETE CASCADE ON UPDATE CASCADE;

