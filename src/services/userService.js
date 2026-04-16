const { getConnection } = require('../config/database');

class UserService {
  async createUser(userData) {
    const { name, email, age } = userData;
    const connection = getConnection();
    const [result] = await connection.execute(
      'INSERT INTO users (name, email, age) VALUES (?, ?, ?)',
      [name, email, age]
    );
    return { id: result.insertId, name, email, age };
  }

  async getAllUsers(page = 1, limit = 10, search = '') {
    const connection = getConnection();
    const offset = (page - 1) * limit;
    let query = 'SELECT * FROM users';
    let params = [];

    if (search) {
      query += ' WHERE name LIKE ? OR email LIKE ?';
      params = [`%${search}%`, `%${search}%`];
    }

    query += ' ORDER BY created_at DESC LIMIT ? OFFSET ?';
    params.push(limit, offset);

    const [rows] = await connection.execute(query, params);
    return rows;
  }

  async getUserById(id) {
    const connection = getConnection();
    const [rows] = await connection.execute('SELECT * FROM users WHERE id = ?', [id]);
    return rows[0];
  }

  async updateUser(id, userData) {
    const { name, email, age } = userData;
    const connection = getConnection();
    await connection.execute(
      'UPDATE users SET name = ?, email = ?, age = ? WHERE id = ?',
      [name, email, age, id]
    );
    return { id, name, email, age };
  }

  async deleteUser(id) {
    const connection = getConnection();
    await connection.execute('DELETE FROM users WHERE id = ?', [id]);
  }

  async checkEmailExists(email, excludeId = null) {
    const connection = getConnection();
    let query = 'SELECT id FROM users WHERE email = ?';
    let params = [email];

    if (excludeId) {
      query += ' AND id != ?';
      params.push(excludeId);
    }

    const [rows] = await connection.execute(query, params);
    return rows.length > 0;
  }
}

module.exports = new UserService();