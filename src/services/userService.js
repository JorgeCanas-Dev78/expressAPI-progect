const userRepository = require('../repositories/userRepository');
const AppError = require('../utils/AppError');

class UserService {
  async getAllUsers() {
    return await userRepository.findAll();
  }

  async getUserById(id) {
    const user = await userRepository.findById(id);
    if (!user) {
      throw new AppError('Usuário não encontrado', 404);
    }
    return user;
  }

  async createUser(data) {
    const existingUser = await userRepository.findByEmail(data.email);
    if (existingUser) {
      throw new AppError('Email já cadastrado', 409);
    }
    return await userRepository.create(data);
  }

  async updateUser(id, data) {
    const user = await userRepository.findById(id);
    if (!user) {
      throw new AppError('Usuário não encontrado', 404);
    }
    
    if (data.email && data.email !== user.email) {
      const existingUser = await userRepository.findByEmail(data.email);
      if (existingUser && existingUser.id !== id) {
        throw new AppError('Email já está em uso por outro usuário', 409);
      }
    }
    
    const updatedUser = await userRepository.update(id, data);
    return updatedUser;
  }

  async deleteUser(id) {
    const user = await userRepository.findById(id);
    if (!user) {
      throw new AppError('Usuário não encontrado', 404);
    }
    await userRepository.delete(id);
    return true;
  }
}

module.exports = new UserService();