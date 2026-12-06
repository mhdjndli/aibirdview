-- CreateTable
CREATE TABLE "GuideSpot" (
    "id" TEXT NOT NULL,
    "toolId" TEXT NOT NULL,
    "postSlug" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "amountCents" INTEGER NOT NULL,
    "startsAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "endsAt" TIMESTAMP(3) NOT NULL,
    "stripeSessionId" TEXT,
    "stripePaymentIntentId" TEXT,
    "refundedAt" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "GuideSpot_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "GuideSpot_stripeSessionId_key" ON "GuideSpot"("stripeSessionId");

-- CreateIndex
CREATE INDEX "GuideSpot_postSlug_endsAt_idx" ON "GuideSpot"("postSlug", "endsAt");

-- CreateIndex
CREATE INDEX "GuideSpot_toolId_idx" ON "GuideSpot"("toolId");

-- AddForeignKey
ALTER TABLE "GuideSpot" ADD CONSTRAINT "GuideSpot_toolId_fkey" FOREIGN KEY ("toolId") REFERENCES "Tool"("id") ON DELETE CASCADE ON UPDATE CASCADE;

