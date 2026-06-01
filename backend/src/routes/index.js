const { Router } = require('express');
const { authenticate, authorize } = require('../middleware/auth');
const auth       = require('../controllers/authController');
const students   = require('../controllers/studentController');
const teachers   = require('../controllers/teacherController');
const attendance = require('../controllers/attendanceController');
const grades     = require('../controllers/gradeController');

const router = Router();

//Auth routes
router.post('/auth/register', require('../controllers/authController').register);
router.post('/auth/login',    require('../controllers/authController').login);
router.get('/auth/me', authenticate, require('../controllers/authController').getuser);
// router.put ('/auth/update-profile',       authenticate, require('../controllers/authController').updateInfo);

//Student routes
router.get ('/students',      authenticate, require('../controllers/studentController').getAll);
// router.get ('/students/:id',  authenticate, require('../controllers/studentController').getOne);
router.post('/students',       require('../controllers/studentController').create);
router.put ('/students/:id',  authenticate, authorize('admin'), require('../controllers/studentController').update);
router.delete('/students/:id',authenticate, authorize('admin'), require('../controllers/studentController').remove);

//Attendance routes
router.get ('/attendance',                    authenticate, require('../controllers/attendanceController').getAttendance);
router.post('/attendance',                    authenticate, authorize('admin','teacher'), require('../controllers/attendanceController').markAttendance);
// router.get ('/attendance/summary/:student_id',authenticate, require('../controllers/attendanceController').summary);

//Teacher routes
router.get ('/teachers',      authenticate, require('../controllers/teacherController').getAll); 
router.post('/teachers',      authenticate, authorize('admin'), require('../controllers/teacherController').create);
router.put ('/teachers/:id',  authenticate, authorize('admin'), require('../controllers/teacherController').update); 

//Class routes
router.get ('/classes',      authenticate, require('../controllers/classController').getAll); 
router.post('/classes',      authenticate, authorize('admin'), require('../controllers/classController').create);
router.put ('/classes/:id',  authenticate, authorize('admin'), require('../controllers/classController').update); 

//Grades routes
router.get ('/grades',                    authenticate, require('../controllers/gradeController').getGrades);
router.post('/grades',                    authenticate, authorize('admin','teacher'), require('../controllers/gradeController').addGrade);
router.get ('/grades/report/:student_id', authenticate, require('../controllers/gradeController').report);

module.exports = router;



