// repositories/student.repository.js
const { query } = require('../config/db');

// This fragment is appended to every SELECT to hide "deleted" records
const ALIVE = `"isDeleted" = false`;

class StudentRepository {
  async findAll({ major, limit = 50, offset = 0 } = {}) {
    const params = [];
    let where = ALIVE;

    if (major) {
      params.push(major);
      where += ` AND major = $${params.length}`;
    }

    params.push(limit, offset);
    const sql = `
      SELECT id, name, email, major, gpa, promotion, "createdAt", "updatedAt"
      FROM students
      WHERE ${where}
      ORDER BY name ASC
      LIMIT $${params.length - 1} OFFSET $${params.length}
    `;
    const { rows } = await query(sql, params);
    return rows;
  }

  async softDelete(id) {
    const sql = `
      UPDATE students
      SET "isDeleted" = true, "deletedAt" = NOW(), "updatedAt" = NOW()
      WHERE id = $1 AND ${ALIVE}
    `;
    const { rowCount } = await query(sql, [id]);
    return rowCount > 0;
  }
}

module.exports = new StudentRepository();