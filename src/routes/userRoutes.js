const express = require('express');
const userController = require('../controllers/userController');
const { validateUser } = require('../middleware/validation');

const router = express.Router();

router.post('/', validateUser, userController.createUser);
router.get('/', userController.getAllUsers);
router.get('/:id', userController.getUserById);
router.put('/:id', validateUser, userController.updateUser);
router.delete('/:id', userController.deleteUser);

module.exports = router;