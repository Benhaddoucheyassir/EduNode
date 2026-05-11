-- migrations/001_create_students.sql
CREATE TABLE IF NOT EXISTS students (
  id          SERIAL        PRIMARY KEY,
  name        VARCHAR(255)  NOT NULL,
  email       VARCHAR(255)  NOT NULL UNIQUE,
  major       VARCHAR(255),
  gpa         NUMERIC(3,2)  CHECK (gpa BETWEEN 0 AND 4.0),
  promotion   SMALLINT,
  "isDeleted" BOOLEAN       NOT NULL DEFAULT false, --
  "deletedAt" TIMESTAMPTZ,
  "createdAt" TIMESTAMPTZ   NOT NULL DEFAULT NOW(),
  "updatedAt" TIMESTAMPTZ   NOT NULL DEFAULT NOW()
);

-- Index only the "alive" students to optimize Soft-Delete lookups
CREATE INDEX IF NOT EXISTS idx_students_alive ON students (id) WHERE "isDeleted" = false;