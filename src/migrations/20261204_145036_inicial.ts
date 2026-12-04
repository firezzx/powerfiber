import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_productos_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__productos_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_paises_codigo" AS ENUM('ar', 'pe', 'ec');
  CREATE TYPE "public"."enum_distribuidores_pais" AS ENUM('ar', 'pe', 'ec');
  CREATE TYPE "public"."enum_distribuidores_tipo" AS ENUM('master', 'distribuidor');
  CREATE TYPE "public"."enum_documentos_tipo" AS ENUM('datasheet', 'catalogo', 'manual', 'otro');
  CREATE TYPE "public"."enum_users_paises" AS ENUM('ar', 'pe', 'ec');
  CREATE TYPE "public"."enum_users_rol" AS ENUM('admin', 'editor', 'editor-pais');
  CREATE TABLE "productos_especificaciones" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"nombre" varchar,
  	"valor" varchar
  );
  
  CREATE TABLE "productos_paises_ar_especificaciones" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"nombre" varchar,
  	"valor" varchar
  );
  
  CREATE TABLE "productos_paises_pe_especificaciones" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"nombre" varchar,
  	"valor" varchar
  );
  
  CREATE TABLE "productos_paises_ec_especificaciones" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"nombre" varchar,
  	"valor" varchar
  );
  
  CREATE TABLE "productos" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"nombre" varchar,
  	"modelo" varchar,
  	"marca_id" integer,
  	"descripcion" varchar,
  	"datasheet_id" integer,
  	"datasheet_url" varchar,
  	"paises_ar_disponible" boolean DEFAULT false,
  	"paises_ar_nombre" varchar,
  	"paises_ar_datasheet_id" integer,
  	"paises_ar_datasheet_url" varchar,
  	"paises_ar_slug_anterior" varchar,
  	"paises_pe_disponible" boolean DEFAULT false,
  	"paises_pe_nombre" varchar,
  	"paises_pe_datasheet_id" integer,
  	"paises_pe_datasheet_url" varchar,
  	"paises_pe_slug_anterior" varchar,
  	"paises_ec_disponible" boolean DEFAULT false,
  	"paises_ec_nombre" varchar,
  	"paises_ec_datasheet_id" integer,
  	"paises_ec_datasheet_url" varchar,
  	"paises_ec_slug_anterior" varchar,
  	"slug" varchar,
  	"nuevo" boolean,
  	"destacado" boolean,
  	"revisar" boolean,
  	"notas_revision" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"_status" "enum_productos_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "productos_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"categorias_id" integer,
  	"media_id" integer
  );
  
  CREATE TABLE "_productos_v_version_especificaciones" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"nombre" varchar,
  	"valor" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_productos_v_version_paises_ar_especificaciones" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"nombre" varchar,
  	"valor" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_productos_v_version_paises_pe_especificaciones" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"nombre" varchar,
  	"valor" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_productos_v_version_paises_ec_especificaciones" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"nombre" varchar,
  	"valor" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_productos_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_nombre" varchar,
  	"version_modelo" varchar,
  	"version_marca_id" integer,
  	"version_descripcion" varchar,
  	"version_datasheet_id" integer,
  	"version_datasheet_url" varchar,
  	"version_paises_ar_disponible" boolean DEFAULT false,
  	"version_paises_ar_nombre" varchar,
  	"version_paises_ar_datasheet_id" integer,
  	"version_paises_ar_datasheet_url" varchar,
  	"version_paises_ar_slug_anterior" varchar,
  	"version_paises_pe_disponible" boolean DEFAULT false,
  	"version_paises_pe_nombre" varchar,
  	"version_paises_pe_datasheet_id" integer,
  	"version_paises_pe_datasheet_url" varchar,
  	"version_paises_pe_slug_anterior" varchar,
  	"version_paises_ec_disponible" boolean DEFAULT false,
  	"version_paises_ec_nombre" varchar,
  	"version_paises_ec_datasheet_id" integer,
  	"version_paises_ec_datasheet_url" varchar,
  	"version_paises_ec_slug_anterior" varchar,
  	"version_slug" varchar,
  	"version_nuevo" boolean,
  	"version_destacado" boolean,
  	"version_revisar" boolean,
  	"version_notas_revision" varchar,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "enum__productos_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  
  CREATE TABLE "_productos_v_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"categorias_id" integer,
  	"media_id" integer
  );
  
  CREATE TABLE "categorias" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"nombre" varchar NOT NULL,
  	"slug" varchar NOT NULL,
  	"marca_id" integer NOT NULL,
  	"orden" numeric DEFAULT 0,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "marcas" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"nombre" varchar NOT NULL,
  	"slug" varchar NOT NULL,
  	"bajada" varchar,
  	"logo_id" integer,
  	"orden" numeric DEFAULT 0,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "paises" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"codigo" "enum_paises_codigo" NOT NULL,
  	"nombre" varchar NOT NULL,
  	"telefono" varchar,
  	"whatsapp" varchar,
  	"email" varchar,
  	"direccion" varchar,
  	"horario" varchar,
  	"hero_titulo" varchar,
  	"hero_texto" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "paises_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"productos_id" integer
  );
  
  CREATE TABLE "distribuidores" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"nombre" varchar NOT NULL,
  	"pais" "enum_distribuidores_pais" NOT NULL,
  	"tipo" "enum_distribuidores_tipo" DEFAULT 'distribuidor',
  	"localidad" varchar,
  	"direccion" varchar,
  	"telefono" varchar,
  	"email" varchar,
  	"web" varchar,
  	"logo_id" integer,
  	"orden" numeric DEFAULT 0,
  	"revisar" boolean,
  	"notas_revision" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "media" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"alt" varchar NOT NULL,
  	"origen" varchar,
  	"prefix" varchar DEFAULT 'imagenes',
  	"_objectkey" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"url" varchar,
  	"thumbnail_u_r_l" varchar,
  	"filename" varchar,
  	"mime_type" varchar,
  	"filesize" numeric,
  	"width" numeric,
  	"height" numeric,
  	"focal_x" numeric,
  	"focal_y" numeric,
  	"sizes_miniatura_url" varchar,
  	"sizes_miniatura_width" numeric,
  	"sizes_miniatura_height" numeric,
  	"sizes_miniatura_mime_type" varchar,
  	"sizes_miniatura_filesize" numeric,
  	"sizes_miniatura_filename" varchar,
  	"sizes_tarjeta_url" varchar,
  	"sizes_tarjeta_width" numeric,
  	"sizes_tarjeta_height" numeric,
  	"sizes_tarjeta_mime_type" varchar,
  	"sizes_tarjeta_filesize" numeric,
  	"sizes_tarjeta_filename" varchar,
  	"sizes_grande_url" varchar,
  	"sizes_grande_width" numeric,
  	"sizes_grande_height" numeric,
  	"sizes_grande_mime_type" varchar,
  	"sizes_grande_filesize" numeric,
  	"sizes_grande_filename" varchar
  );
  
  CREATE TABLE "documentos" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"titulo" varchar NOT NULL,
  	"tipo" "enum_documentos_tipo" DEFAULT 'datasheet',
  	"origen" varchar,
  	"prefix" varchar DEFAULT 'documentos',
  	"_objectkey" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"url" varchar,
  	"thumbnail_u_r_l" varchar,
  	"filename" varchar,
  	"mime_type" varchar,
  	"filesize" numeric,
  	"width" numeric,
  	"height" numeric,
  	"focal_x" numeric,
  	"focal_y" numeric
  );
  
  CREATE TABLE "users_paises" (
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"value" "enum_users_paises",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "users_sessions" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"created_at" timestamp(3) with time zone,
  	"expires_at" timestamp(3) with time zone NOT NULL
  );
  
  CREATE TABLE "users" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"nombre" varchar NOT NULL,
  	"rol" "enum_users_rol" DEFAULT 'editor' NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"email" varchar NOT NULL,
  	"reset_password_token" varchar,
  	"reset_password_expiration" timestamp(3) with time zone,
  	"salt" varchar,
  	"hash" varchar,
  	"reset_password_requested_at" timestamp(3) with time zone,
  	"login_attempts" numeric DEFAULT 0,
  	"lock_until" timestamp(3) with time zone
  );
  
  CREATE TABLE "payload_kv" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"key" varchar NOT NULL,
  	"data" jsonb NOT NULL
  );
  
  CREATE TABLE "payload_locked_documents" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"global_slug" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "payload_locked_documents_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"productos_id" integer,
  	"categorias_id" integer,
  	"marcas_id" integer,
  	"paises_id" integer,
  	"distribuidores_id" integer,
  	"media_id" integer,
  	"documentos_id" integer,
  	"users_id" integer
  );
  
  CREATE TABLE "payload_preferences" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"key" varchar,
  	"value" jsonb,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "payload_preferences_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"users_id" integer
  );
  
  CREATE TABLE "payload_migrations" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"batch" numeric,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  ALTER TABLE "productos_especificaciones" ADD CONSTRAINT "productos_especificaciones_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."productos"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "productos_paises_ar_especificaciones" ADD CONSTRAINT "productos_paises_ar_especificaciones_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."productos"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "productos_paises_pe_especificaciones" ADD CONSTRAINT "productos_paises_pe_especificaciones_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."productos"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "productos_paises_ec_especificaciones" ADD CONSTRAINT "productos_paises_ec_especificaciones_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."productos"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "productos" ADD CONSTRAINT "productos_marca_id_marcas_id_fk" FOREIGN KEY ("marca_id") REFERENCES "public"."marcas"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "productos" ADD CONSTRAINT "productos_datasheet_id_documentos_id_fk" FOREIGN KEY ("datasheet_id") REFERENCES "public"."documentos"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "productos" ADD CONSTRAINT "productos_paises_ar_datasheet_id_documentos_id_fk" FOREIGN KEY ("paises_ar_datasheet_id") REFERENCES "public"."documentos"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "productos" ADD CONSTRAINT "productos_paises_pe_datasheet_id_documentos_id_fk" FOREIGN KEY ("paises_pe_datasheet_id") REFERENCES "public"."documentos"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "productos" ADD CONSTRAINT "productos_paises_ec_datasheet_id_documentos_id_fk" FOREIGN KEY ("paises_ec_datasheet_id") REFERENCES "public"."documentos"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "productos_rels" ADD CONSTRAINT "productos_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."productos"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "productos_rels" ADD CONSTRAINT "productos_rels_categorias_fk" FOREIGN KEY ("categorias_id") REFERENCES "public"."categorias"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "productos_rels" ADD CONSTRAINT "productos_rels_media_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_productos_v_version_especificaciones" ADD CONSTRAINT "_productos_v_version_especificaciones_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_productos_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_productos_v_version_paises_ar_especificaciones" ADD CONSTRAINT "_productos_v_version_paises_ar_especificaciones_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_productos_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_productos_v_version_paises_pe_especificaciones" ADD CONSTRAINT "_productos_v_version_paises_pe_especificaciones_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_productos_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_productos_v_version_paises_ec_especificaciones" ADD CONSTRAINT "_productos_v_version_paises_ec_especificaciones_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_productos_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_productos_v" ADD CONSTRAINT "_productos_v_parent_id_productos_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."productos"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_productos_v" ADD CONSTRAINT "_productos_v_version_marca_id_marcas_id_fk" FOREIGN KEY ("version_marca_id") REFERENCES "public"."marcas"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_productos_v" ADD CONSTRAINT "_productos_v_version_datasheet_id_documentos_id_fk" FOREIGN KEY ("version_datasheet_id") REFERENCES "public"."documentos"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_productos_v" ADD CONSTRAINT "_productos_v_version_paises_ar_datasheet_id_documentos_id_fk" FOREIGN KEY ("version_paises_ar_datasheet_id") REFERENCES "public"."documentos"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_productos_v" ADD CONSTRAINT "_productos_v_version_paises_pe_datasheet_id_documentos_id_fk" FOREIGN KEY ("version_paises_pe_datasheet_id") REFERENCES "public"."documentos"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_productos_v" ADD CONSTRAINT "_productos_v_version_paises_ec_datasheet_id_documentos_id_fk" FOREIGN KEY ("version_paises_ec_datasheet_id") REFERENCES "public"."documentos"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_productos_v_rels" ADD CONSTRAINT "_productos_v_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_productos_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_productos_v_rels" ADD CONSTRAINT "_productos_v_rels_categorias_fk" FOREIGN KEY ("categorias_id") REFERENCES "public"."categorias"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_productos_v_rels" ADD CONSTRAINT "_productos_v_rels_media_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "categorias" ADD CONSTRAINT "categorias_marca_id_marcas_id_fk" FOREIGN KEY ("marca_id") REFERENCES "public"."marcas"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "marcas" ADD CONSTRAINT "marcas_logo_id_media_id_fk" FOREIGN KEY ("logo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "paises_rels" ADD CONSTRAINT "paises_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."paises"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "paises_rels" ADD CONSTRAINT "paises_rels_productos_fk" FOREIGN KEY ("productos_id") REFERENCES "public"."productos"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "distribuidores" ADD CONSTRAINT "distribuidores_logo_id_media_id_fk" FOREIGN KEY ("logo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "users_paises" ADD CONSTRAINT "users_paises_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "users_sessions" ADD CONSTRAINT "users_sessions_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."payload_locked_documents"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_productos_fk" FOREIGN KEY ("productos_id") REFERENCES "public"."productos"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_categorias_fk" FOREIGN KEY ("categorias_id") REFERENCES "public"."categorias"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_marcas_fk" FOREIGN KEY ("marcas_id") REFERENCES "public"."marcas"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_paises_fk" FOREIGN KEY ("paises_id") REFERENCES "public"."paises"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_distribuidores_fk" FOREIGN KEY ("distribuidores_id") REFERENCES "public"."distribuidores"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_media_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_documentos_fk" FOREIGN KEY ("documentos_id") REFERENCES "public"."documentos"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_preferences_rels" ADD CONSTRAINT "payload_preferences_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."payload_preferences"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_preferences_rels" ADD CONSTRAINT "payload_preferences_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "productos_especificaciones_order_idx" ON "productos_especificaciones" USING btree ("_order");
  CREATE INDEX "productos_especificaciones_parent_id_idx" ON "productos_especificaciones" USING btree ("_parent_id");
  CREATE INDEX "productos_paises_ar_especificaciones_order_idx" ON "productos_paises_ar_especificaciones" USING btree ("_order");
  CREATE INDEX "productos_paises_ar_especificaciones_parent_id_idx" ON "productos_paises_ar_especificaciones" USING btree ("_parent_id");
  CREATE INDEX "productos_paises_pe_especificaciones_order_idx" ON "productos_paises_pe_especificaciones" USING btree ("_order");
  CREATE INDEX "productos_paises_pe_especificaciones_parent_id_idx" ON "productos_paises_pe_especificaciones" USING btree ("_parent_id");
  CREATE INDEX "productos_paises_ec_especificaciones_order_idx" ON "productos_paises_ec_especificaciones" USING btree ("_order");
  CREATE INDEX "productos_paises_ec_especificaciones_parent_id_idx" ON "productos_paises_ec_especificaciones" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "productos_modelo_idx" ON "productos" USING btree ("modelo");
  CREATE INDEX "productos_marca_idx" ON "productos" USING btree ("marca_id");
  CREATE INDEX "productos_datasheet_idx" ON "productos" USING btree ("datasheet_id");
  CREATE INDEX "productos_paises_ar_paises_ar_datasheet_idx" ON "productos" USING btree ("paises_ar_datasheet_id");
  CREATE INDEX "productos_paises_pe_paises_pe_datasheet_idx" ON "productos" USING btree ("paises_pe_datasheet_id");
  CREATE INDEX "productos_paises_ec_paises_ec_datasheet_idx" ON "productos" USING btree ("paises_ec_datasheet_id");
  CREATE UNIQUE INDEX "productos_slug_idx" ON "productos" USING btree ("slug");
  CREATE INDEX "productos_updated_at_idx" ON "productos" USING btree ("updated_at");
  CREATE INDEX "productos_created_at_idx" ON "productos" USING btree ("created_at");
  CREATE INDEX "productos__status_idx" ON "productos" USING btree ("_status");
  CREATE INDEX "productos_rels_order_idx" ON "productos_rels" USING btree ("order");
  CREATE INDEX "productos_rels_parent_idx" ON "productos_rels" USING btree ("parent_id");
  CREATE INDEX "productos_rels_path_idx" ON "productos_rels" USING btree ("path");
  CREATE INDEX "productos_rels_categorias_id_idx" ON "productos_rels" USING btree ("categorias_id");
  CREATE INDEX "productos_rels_media_id_idx" ON "productos_rels" USING btree ("media_id");
  CREATE INDEX "_productos_v_version_especificaciones_order_idx" ON "_productos_v_version_especificaciones" USING btree ("_order");
  CREATE INDEX "_productos_v_version_especificaciones_parent_id_idx" ON "_productos_v_version_especificaciones" USING btree ("_parent_id");
  CREATE INDEX "_productos_v_version_paises_ar_especificaciones_order_idx" ON "_productos_v_version_paises_ar_especificaciones" USING btree ("_order");
  CREATE INDEX "_productos_v_version_paises_ar_especificaciones_parent_id_idx" ON "_productos_v_version_paises_ar_especificaciones" USING btree ("_parent_id");
  CREATE INDEX "_productos_v_version_paises_pe_especificaciones_order_idx" ON "_productos_v_version_paises_pe_especificaciones" USING btree ("_order");
  CREATE INDEX "_productos_v_version_paises_pe_especificaciones_parent_id_idx" ON "_productos_v_version_paises_pe_especificaciones" USING btree ("_parent_id");
  CREATE INDEX "_productos_v_version_paises_ec_especificaciones_order_idx" ON "_productos_v_version_paises_ec_especificaciones" USING btree ("_order");
  CREATE INDEX "_productos_v_version_paises_ec_especificaciones_parent_id_idx" ON "_productos_v_version_paises_ec_especificaciones" USING btree ("_parent_id");
  CREATE INDEX "_productos_v_parent_idx" ON "_productos_v" USING btree ("parent_id");
  CREATE INDEX "_productos_v_version_version_modelo_idx" ON "_productos_v" USING btree ("version_modelo");
  CREATE INDEX "_productos_v_version_version_marca_idx" ON "_productos_v" USING btree ("version_marca_id");
  CREATE INDEX "_productos_v_version_version_datasheet_idx" ON "_productos_v" USING btree ("version_datasheet_id");
  CREATE INDEX "_productos_v_version_paises_ar_version_paises_ar_datashe_idx" ON "_productos_v" USING btree ("version_paises_ar_datasheet_id");
  CREATE INDEX "_productos_v_version_paises_pe_version_paises_pe_datashe_idx" ON "_productos_v" USING btree ("version_paises_pe_datasheet_id");
  CREATE INDEX "_productos_v_version_paises_ec_version_paises_ec_datashe_idx" ON "_productos_v" USING btree ("version_paises_ec_datasheet_id");
  CREATE INDEX "_productos_v_version_version_slug_idx" ON "_productos_v" USING btree ("version_slug");
  CREATE INDEX "_productos_v_version_version_updated_at_idx" ON "_productos_v" USING btree ("version_updated_at");
  CREATE INDEX "_productos_v_version_version_created_at_idx" ON "_productos_v" USING btree ("version_created_at");
  CREATE INDEX "_productos_v_version_version__status_idx" ON "_productos_v" USING btree ("version__status");
  CREATE INDEX "_productos_v_created_at_idx" ON "_productos_v" USING btree ("created_at");
  CREATE INDEX "_productos_v_updated_at_idx" ON "_productos_v" USING btree ("updated_at");
  CREATE INDEX "_productos_v_latest_idx" ON "_productos_v" USING btree ("latest");
  CREATE INDEX "_productos_v_rels_order_idx" ON "_productos_v_rels" USING btree ("order");
  CREATE INDEX "_productos_v_rels_parent_idx" ON "_productos_v_rels" USING btree ("parent_id");
  CREATE INDEX "_productos_v_rels_path_idx" ON "_productos_v_rels" USING btree ("path");
  CREATE INDEX "_productos_v_rels_categorias_id_idx" ON "_productos_v_rels" USING btree ("categorias_id");
  CREATE INDEX "_productos_v_rels_media_id_idx" ON "_productos_v_rels" USING btree ("media_id");
  CREATE UNIQUE INDEX "categorias_nombre_idx" ON "categorias" USING btree ("nombre");
  CREATE UNIQUE INDEX "categorias_slug_idx" ON "categorias" USING btree ("slug");
  CREATE INDEX "categorias_marca_idx" ON "categorias" USING btree ("marca_id");
  CREATE INDEX "categorias_updated_at_idx" ON "categorias" USING btree ("updated_at");
  CREATE INDEX "categorias_created_at_idx" ON "categorias" USING btree ("created_at");
  CREATE UNIQUE INDEX "marcas_nombre_idx" ON "marcas" USING btree ("nombre");
  CREATE UNIQUE INDEX "marcas_slug_idx" ON "marcas" USING btree ("slug");
  CREATE INDEX "marcas_logo_idx" ON "marcas" USING btree ("logo_id");
  CREATE INDEX "marcas_updated_at_idx" ON "marcas" USING btree ("updated_at");
  CREATE INDEX "marcas_created_at_idx" ON "marcas" USING btree ("created_at");
  CREATE UNIQUE INDEX "paises_codigo_idx" ON "paises" USING btree ("codigo");
  CREATE INDEX "paises_updated_at_idx" ON "paises" USING btree ("updated_at");
  CREATE INDEX "paises_created_at_idx" ON "paises" USING btree ("created_at");
  CREATE INDEX "paises_rels_order_idx" ON "paises_rels" USING btree ("order");
  CREATE INDEX "paises_rels_parent_idx" ON "paises_rels" USING btree ("parent_id");
  CREATE INDEX "paises_rels_path_idx" ON "paises_rels" USING btree ("path");
  CREATE INDEX "paises_rels_productos_id_idx" ON "paises_rels" USING btree ("productos_id");
  CREATE INDEX "distribuidores_logo_idx" ON "distribuidores" USING btree ("logo_id");
  CREATE INDEX "distribuidores_updated_at_idx" ON "distribuidores" USING btree ("updated_at");
  CREATE INDEX "distribuidores_created_at_idx" ON "distribuidores" USING btree ("created_at");
  CREATE INDEX "media_updated_at_idx" ON "media" USING btree ("updated_at");
  CREATE INDEX "media_created_at_idx" ON "media" USING btree ("created_at");
  CREATE UNIQUE INDEX "media_filename_idx" ON "media" USING btree ("filename");
  CREATE INDEX "media_sizes_miniatura_sizes_miniatura_filename_idx" ON "media" USING btree ("sizes_miniatura_filename");
  CREATE INDEX "media_sizes_tarjeta_sizes_tarjeta_filename_idx" ON "media" USING btree ("sizes_tarjeta_filename");
  CREATE INDEX "media_sizes_grande_sizes_grande_filename_idx" ON "media" USING btree ("sizes_grande_filename");
  CREATE INDEX "documentos_updated_at_idx" ON "documentos" USING btree ("updated_at");
  CREATE INDEX "documentos_created_at_idx" ON "documentos" USING btree ("created_at");
  CREATE UNIQUE INDEX "documentos_filename_idx" ON "documentos" USING btree ("filename");
  CREATE INDEX "users_paises_order_idx" ON "users_paises" USING btree ("order");
  CREATE INDEX "users_paises_parent_idx" ON "users_paises" USING btree ("parent_id");
  CREATE INDEX "users_sessions_order_idx" ON "users_sessions" USING btree ("_order");
  CREATE INDEX "users_sessions_parent_id_idx" ON "users_sessions" USING btree ("_parent_id");
  CREATE INDEX "users_updated_at_idx" ON "users" USING btree ("updated_at");
  CREATE INDEX "users_created_at_idx" ON "users" USING btree ("created_at");
  CREATE UNIQUE INDEX "users_email_idx" ON "users" USING btree ("email");
  CREATE UNIQUE INDEX "payload_kv_key_idx" ON "payload_kv" USING btree ("key");
  CREATE INDEX "payload_locked_documents_global_slug_idx" ON "payload_locked_documents" USING btree ("global_slug");
  CREATE INDEX "payload_locked_documents_updated_at_idx" ON "payload_locked_documents" USING btree ("updated_at");
  CREATE INDEX "payload_locked_documents_created_at_idx" ON "payload_locked_documents" USING btree ("created_at");
  CREATE INDEX "payload_locked_documents_rels_order_idx" ON "payload_locked_documents_rels" USING btree ("order");
  CREATE INDEX "payload_locked_documents_rels_parent_idx" ON "payload_locked_documents_rels" USING btree ("parent_id");
  CREATE INDEX "payload_locked_documents_rels_path_idx" ON "payload_locked_documents_rels" USING btree ("path");
  CREATE INDEX "payload_locked_documents_rels_productos_id_idx" ON "payload_locked_documents_rels" USING btree ("productos_id");
  CREATE INDEX "payload_locked_documents_rels_categorias_id_idx" ON "payload_locked_documents_rels" USING btree ("categorias_id");
  CREATE INDEX "payload_locked_documents_rels_marcas_id_idx" ON "payload_locked_documents_rels" USING btree ("marcas_id");
  CREATE INDEX "payload_locked_documents_rels_paises_id_idx" ON "payload_locked_documents_rels" USING btree ("paises_id");
  CREATE INDEX "payload_locked_documents_rels_distribuidores_id_idx" ON "payload_locked_documents_rels" USING btree ("distribuidores_id");
  CREATE INDEX "payload_locked_documents_rels_media_id_idx" ON "payload_locked_documents_rels" USING btree ("media_id");
  CREATE INDEX "payload_locked_documents_rels_documentos_id_idx" ON "payload_locked_documents_rels" USING btree ("documentos_id");
  CREATE INDEX "payload_locked_documents_rels_users_id_idx" ON "payload_locked_documents_rels" USING btree ("users_id");
  CREATE INDEX "payload_preferences_key_idx" ON "payload_preferences" USING btree ("key");
  CREATE INDEX "payload_preferences_updated_at_idx" ON "payload_preferences" USING btree ("updated_at");
  CREATE INDEX "payload_preferences_created_at_idx" ON "payload_preferences" USING btree ("created_at");
  CREATE INDEX "payload_preferences_rels_order_idx" ON "payload_preferences_rels" USING btree ("order");
  CREATE INDEX "payload_preferences_rels_parent_idx" ON "payload_preferences_rels" USING btree ("parent_id");
  CREATE INDEX "payload_preferences_rels_path_idx" ON "payload_preferences_rels" USING btree ("path");
  CREATE INDEX "payload_preferences_rels_users_id_idx" ON "payload_preferences_rels" USING btree ("users_id");
  CREATE INDEX "payload_migrations_updated_at_idx" ON "payload_migrations" USING btree ("updated_at");
  CREATE INDEX "payload_migrations_created_at_idx" ON "payload_migrations" USING btree ("created_at");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "productos_especificaciones" CASCADE;
  DROP TABLE "productos_paises_ar_especificaciones" CASCADE;
  DROP TABLE "productos_paises_pe_especificaciones" CASCADE;
  DROP TABLE "productos_paises_ec_especificaciones" CASCADE;
  DROP TABLE "productos" CASCADE;
  DROP TABLE "productos_rels" CASCADE;
  DROP TABLE "_productos_v_version_especificaciones" CASCADE;
  DROP TABLE "_productos_v_version_paises_ar_especificaciones" CASCADE;
  DROP TABLE "_productos_v_version_paises_pe_especificaciones" CASCADE;
  DROP TABLE "_productos_v_version_paises_ec_especificaciones" CASCADE;
  DROP TABLE "_productos_v" CASCADE;
  DROP TABLE "_productos_v_rels" CASCADE;
  DROP TABLE "categorias" CASCADE;
  DROP TABLE "marcas" CASCADE;
  DROP TABLE "paises" CASCADE;
  DROP TABLE "paises_rels" CASCADE;
  DROP TABLE "distribuidores" CASCADE;
  DROP TABLE "media" CASCADE;
  DROP TABLE "documentos" CASCADE;
  DROP TABLE "users_paises" CASCADE;
  DROP TABLE "users_sessions" CASCADE;
  DROP TABLE "users" CASCADE;
  DROP TABLE "payload_kv" CASCADE;
  DROP TABLE "payload_locked_documents" CASCADE;
  DROP TABLE "payload_locked_documents_rels" CASCADE;
  DROP TABLE "payload_preferences" CASCADE;
  DROP TABLE "payload_preferences_rels" CASCADE;
  DROP TABLE "payload_migrations" CASCADE;
  DROP TYPE "public"."enum_productos_status";
  DROP TYPE "public"."enum__productos_v_version_status";
  DROP TYPE "public"."enum_paises_codigo";
  DROP TYPE "public"."enum_distribuidores_pais";
  DROP TYPE "public"."enum_distribuidores_tipo";
  DROP TYPE "public"."enum_documentos_tipo";
  DROP TYPE "public"."enum_users_paises";
  DROP TYPE "public"."enum_users_rol";`)
}
