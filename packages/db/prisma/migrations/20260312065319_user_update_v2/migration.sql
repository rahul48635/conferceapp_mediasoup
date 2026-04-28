-- CreateTable
CREATE TABLE "GoogleProvider" (
    "id" TEXT NOT NULL,
    "UserId" INTEGER NOT NULL,
    "email" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "GoogleProvider_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "GoogleProvider_UserId_key" ON "GoogleProvider"("UserId");

-- CreateIndex
CREATE UNIQUE INDEX "GoogleProvider_email_key" ON "GoogleProvider"("email");

-- AddForeignKey
ALTER TABLE "GoogleProvider" ADD CONSTRAINT "GoogleProvider_UserId_fkey" FOREIGN KEY ("UserId") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
