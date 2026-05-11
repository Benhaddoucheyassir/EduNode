// controllers/student.controller.js
const studentService = require('../services/student.service');

const studentController = {
  async list(req, res) {
    try {
      const { major, page, pageSize } = req.query;
      const students = await studentService.getStudents({ major, page, pageSize });
      res.json({ success: true, data: students });
    } catch (err) {
      res.status(err.status || 500).json({ success: false, error: err.message });
    }
  }
};

module.exports = studentController;