const express = require('express')
const router = express.Router()
const {getAllUsers,viewUser ,editUser,deleteUser,postEditUser,searchUser} = require('../controllers/userController');
 
router.get('/', getAllUsers)
router.get('/view/:id', viewUser)
router.get('/edit/:id',editUser)
router.get('/delete/:id',deleteUser)
router.post('/edit/:id', postEditUser)
router.post("/search", searchUser)


module.exports = router