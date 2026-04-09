const userService = require('../services/userService');
const { catchAsync } = require('../utils/catchAsync');

const getAll = catchAsync(async (req, res) => {
  const users = await userService.getAllUsers();
  res.status(200).json({
    status: 'success',
    results: users.length,
    data: { users }
  });
});

const getById = catchAsync(async (req, res) => {
  const user = await userService.getUserById(req.params.id);
  res.status(200).json({
    status: 'success',
    data: { user }
  });
});

const create = catchAsync(async (req, res) => {
  const newUser = await userService.createUser(req.body);
  res.status(201).json({
    status: 'success',
    data: { user: newUser }
  });
});

const update = catchAsync(async (req, res) => {
  const updatedUser = await userService.updateUser(req.params.id, req.body);
  res.status(200).json({
    status: 'success',
    data: { user: updatedUser }
  });
});

const remove = catchAsync(async (req, res) => {
  await userService.deleteUser(req.params.id);
  res.status(204).json({
    status: 'success',
    data: null
  });
});

module.exports = {
  getAll,
  getById,
  create,
  update,
  remove
};