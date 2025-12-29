/*
  Warnings:

  - You are about to drop the `Test` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the column `createdDate` on the `VacancyDetail` table. All the data in the column will be lost.

*/
-- DropTable
PRAGMA foreign_keys=off;
DROP TABLE "Test";
PRAGMA foreign_keys=on;

-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_VacancyDetail" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "responsibilites" TEXT NOT NULL,
    "requiredSkills" TEXT NOT NULL,
    "employmentType" TEXT NOT NULL,
    "jobType" TEXT NOT NULL,
    "vacancyId" INTEGER NOT NULL,
    CONSTRAINT "VacancyDetail_vacancyId_fkey" FOREIGN KEY ("vacancyId") REFERENCES "Vacancy" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);
INSERT INTO "new_VacancyDetail" ("employmentType", "id", "jobType", "requiredSkills", "responsibilites", "vacancyId") SELECT "employmentType", "id", "jobType", "requiredSkills", "responsibilites", "vacancyId" FROM "VacancyDetail";
DROP TABLE "VacancyDetail";
ALTER TABLE "new_VacancyDetail" RENAME TO "VacancyDetail";
CREATE UNIQUE INDEX "VacancyDetail_vacancyId_key" ON "VacancyDetail"("vacancyId");
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;
