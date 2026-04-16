const userService = require('../services/userService');

class UserController {
  async createUser(req, res) {
    try {
      const { name, email, age } = req.body;

      // Check if email already exists
      const emailExists = await userService.checkEmailExists(email);
      if (emailExists) {
        return res.status(400).json({ error: 'Email already exists' });
      }

      const user = await userService.createUser({ name, email, age });
      res.status(201).json(user);
    } catch (error) {
      console.error(error);
      res.status(500).json({ error: 'Internal server error' });
    }
  }

  async getAllUsers(req, res) {
    try {
      const page = parseInt(req.query.page) || 1;
      const limit = parseInt(req.query.limit) || 10;
      const search = req.query.search || '';

      const users = await userService.getAllUsers(page, limit, search);
      res.json(users);
    } catch (error) {
      console.error(error);
      res.status(500).json({ error: 'Internal server error' });
    }
  }

  async getUserById(req, res) {
    try {
      const { id } = req.params;
      const user = await userService.getUserById(id);

      if (!user) {
        return res.status(404).json({ error: 'User not found' });
      }

      res.json(user);
    } catch (error) {
      console.error(error);
      res.status(500).json({ error: 'Internal server error' });
    }
  }

  async updateUser(req, res) {
    try {
      const { id } = req.params;
      const { name, email, age } = req.body;

      // Check if user exists
      const existingUser = await userService.getUserById(id);
      if (!existingUser) {
        return res.status(404).json({ error: 'User not found' });
      }

      // Check if email already exists (excluding current user)
      const emailExists = await userService.checkEmailExists(email, id);
      if (emailExists) {
        return res.status(400).json({ error: 'Email already exists' });
      }

      const user = await userService.updateUser(id, { name, email, age });
      res.json(user);
    } catch (error) {
      console.error(error);
      res.status(500).json({ error: 'Internal server error' });
    }
  }

  async deleteUser(req, res) {
    try {
      const { id } = req.params;

      // Check if user exists
      const user = await userService.getUserById(id);
      if (!user) {
        return res.status(404).json({ error: 'User not found' });
      }

      await userService.deleteUser(id);
      res.status(204).send();
    } catch (error) {
      console.error(error);
      res.status(500).json({ error: 'Internal server error' });
    }
  }
}

module.exports = new UserController();