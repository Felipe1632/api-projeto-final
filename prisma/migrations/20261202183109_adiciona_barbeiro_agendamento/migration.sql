-- AlterTable
ALTER TABLE "agendamentos" ADD COLUMN     "barbeiroId" INTEGER;

-- AddForeignKey
ALTER TABLE "agendamentos" ADD CONSTRAINT "agendamentos_barbeiroId_fkey" FOREIGN KEY ("barbeiroId") REFERENCES "usuarios"("id") ON DELETE SET NULL ON UPDATE CASCADE;
