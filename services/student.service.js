// services/student.service.js
const studentRepository = require('../repositories/student.repository');

class StudentService {
  async getStudents({ major, page = 1, pageSize = 20 } = {}) {
    const limit  = Math.min(parseInt(pageSize) || 20, 100);
    const offset = (Math.max(parseInt(page) || 1, 1) - 1) * limit;
    
    return studentRepository.findAll({ major, limit, offset });
  }

  async createStudent(data) {
    // Business Rule: GPA validation
    if (data.gpa !== undefined && (data.gpa < 0 || data.gpa > 4.0)) {
      const err = new Error('GPA must be between 0.0 and 4.0');
      err.status = 422;
      throw err;
    }
    return studentRepository.create(data);
  }
}

module.exports = new StudentService();