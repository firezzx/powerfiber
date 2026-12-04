import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TABLE "productos_imagenes_externas" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"url" varchar,
  	"miniatura" varchar,
  	"srcset" varchar,
  	"alt" varchar
  );
  
  CREATE TABLE "_productos_v_version_imagenes_externas" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"url" varchar,
  	"miniatura" varchar,
  	"srcset" varchar,
  	"alt" varchar,
  	"_uuid" varchar
  );
  
  ALTER TABLE "productos_imagenes_externas" ADD CONSTRAINT "productos_imagenes_externas_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."productos"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_productos_v_version_imagenes_externas" ADD CONSTRAINT "_productos_v_version_imagenes_externas_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_productos_v"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "productos_imagenes_externas_order_idx" ON "productos_imagenes_externas" USING btree ("_order");
  CREATE INDEX "productos_imagenes_externas_parent_id_idx" ON "productos_imagenes_externas" USING btree ("_parent_id");
  CREATE INDEX "_productos_v_version_imagenes_externas_order_idx" ON "_productos_v_version_imagenes_externas" USING btree ("_order");
  CREATE INDEX "_productos_v_version_imagenes_externas_parent_id_idx" ON "_productos_v_version_imagenes_externas" USING btree ("_parent_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "productos_imagenes_externas" CASCADE;
  DROP TABLE "_productos_v_version_imagenes_externas" CASCADE;`)
}
