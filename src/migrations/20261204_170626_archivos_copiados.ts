import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "productos" ADD COLUMN "archivos_copiados" boolean;
  ALTER TABLE "_productos_v" ADD COLUMN "version_archivos_copiados" boolean;`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "productos" DROP COLUMN "archivos_copiados";
  ALTER TABLE "_productos_v" DROP COLUMN "version_archivos_copiados";`)
}
