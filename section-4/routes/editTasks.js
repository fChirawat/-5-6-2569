const express = require('express');
const router = express.Router();
const db = require('../db');

// PATCH /api/tasks/:id/status
router.patch('/api/tasks/:id/status', async (req, res) => {
  const taskId = req.params.id;
  const { newStatus } = req.body;

  // 🔒 ควรได้จาก auth middleware ไม่ใช่จาก client
  const userId = req.user.id;
  const userRole = req.user.role;

  try {
    // 1) FIX: ป้องกัน SQL แบบปลอดภัย
    const result = await db.query(
      `SELECT * FROM tasks WHERE id = $1`,
      [taskId]
    );

    const task = result.rows[0];

    if (!task) {
      return res.status(404).json({ message: 'Task not found' });
    }

    // 2) FIX: ไม่เชื่อ client, ใช้ role จากระบบจริง
    const isAdmin = userRole === 'admin';
    const isOwner = task.assigned_to === userId;

    if (!isAdmin && !isOwner) {
      return res.status(403).json({ message: 'No permission to edit this task' });
    }

    // 3) FIX: update แบบปลอดภัย
    const allowedStatus = ["To Do", "Done"];
    if (!allowedStatus.includes(newStatus)) {
      return res.status(400).json({ message: "Invalid status" });
    }

    await db.query(
      `UPDATE tasks SET status = $1 WHERE id = $2`,
      [newStatus, taskId]
    );

    return res.status(200).json({
      message: 'Status updated successfully',

      // 4) FIX: ส่งข้อมูลใหม่ ไม่ใช่ค่าเก่า
      task: {
        ...task,
        status: newStatus
      },

      // 5) FIX: ลบข้อมูลลับออก
      updatedBy: {
        id: userId,
        role: userRole
      }
    });

  } catch (err) {
    return res.status(500).json({ error: 'Internal server error' });
  }
});

module.exports = router;