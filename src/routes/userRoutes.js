const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController.js');
const validate = require('../middlewares/validate.js');
const {userCreateSchema, userUpdateSchema, userIdParamSchema} = require("../validation/userValidation.js")

router.route('/').get(userController.getAll).post(validate(userCreateSchema), userController.create);

router
  .route('/:id')
  .get(validate(userIdParamSchema, 'params'), userController.getById)
  .put(validate(userIdParamSchema, 'params'), validate(userUpdateSchema), userController.update)
  .delete(validate(userIdParamSchema, 'params'), userController.remove);

module.exports = router;