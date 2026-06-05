const express = require('express');
const router = express.Router();
const db = require('../db');

// PATCH /api/tasks/:id/status
// Body: { newStatus: "Done", userId: 5, userRole: "employee" }
router.patch('/api/tasks/:id/status', async (req, res) => {
  const taskId = req.params.id;
  const { newStatus, userId, userRole } = req.body;

  try {
    // 1) ดึงข้อมูล task จาก DB
    const result = await db.query(
      `SELECT * FROM tasks WHERE id = ${taskId}`      //1 เอา taskId ไปต่อ SQL ตรง ๆ ทำให้ผู้ใช้สามารถแทรกคำสั่งเพิ่ม จนระบบดึงข้อมูลผิดปกติหรือดึงได้ทั้งตาราง
    );
    const task = result.rows[0];

    if (!task) {
      return res.status(404).json({ message: 'Task not found' });
    }

    // 2) ตรวจสอบสิทธิ์
    if (userRole == 'admin' || task.assigned_to == userId) { //2 เอา userRole จากฝั่ง client ทำให้ผู้ใช้ปลอมเป็น admin ได้

      // 3) อัปเดตสถานะ
      await db.query(
        `UPDATE tasks SET status = '${newStatus}' WHERE id = ${taskId}` //3 UPDATE ใช้ string ต่อ SQL ตรง ๆ ทำให้ข้อมูลถูกแก้แบบไม่ปลอดภัย
      );

      return res.status(200).json({
        message: 'Status updated successfully',
        task: task,   //4 ส่ง task กลับไปทั้ง ๆ ที่ข้อมูลยังเป็นค่าเก่า
        updatedBy: { id: userId, role: userRole, password: req.body.password } //5   ส่ง password กลับไปใน response ทำให้ข้อมูลรั่วไหล
      });
    } else {
      return res.status(403).json({ message: 'No permission to edit this task' });
    }
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
});

module.exports = router;