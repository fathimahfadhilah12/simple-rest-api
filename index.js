const express = require('express');
const { body, param, validationResult } = require('express-validator');
const cors = require('cors');
const helmet = require('helmet');

const app = express();
app.use(helmet());
app.use(cors());
app.use(express.json());

// In-memory "database"
let users = [];
let nextId = 1;

// Helper for uniform responses
function success(data, message = 'OK') {
  return { status: 'success', message, data };
}
function error(message, errors = null) {
  return { status: 'error', message, errors };
}

// GET /users - list all users
app.get('/users', (req, res) => {
  res.json(success(users));
});

// POST /users - create user
app.post('/users',
  [
    body('name').isString().trim().isLength({ min: 2 }).withMessage('name must be at least 2 characters'),
    body('email').isEmail().withMessage('invalid email address'),
    body('age').optional().isInt({ min: 0 }).withMessage('age must be a positive integer')
  ],
  (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(422).json(error('Validation failed', errors.array()));
    }
    const { name, email, age } = req.body;
    const newUser = { id: nextId++, name, email, age: age === undefined ? null : Number(age), createdAt: new Date().toISOString() };
    users.push(newUser);
    res.status(201).json(success(newUser, 'User created'));
});

// GET /users/:id - get user detail
app.get('/users/:id',
  [
    param('id').isInt({ min: 1 }).withMessage('id must be a positive integer')
  ],
  (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json(error('Invalid parameter', errors.array()));
    }
    const id = Number(req.params.id);
    const user = users.find(u => u.id === id);
    if (!user) return res.status(404).json(error('User not found'));
    res.json(success(user));
});

// Optional: PUT /users/:id - update user
app.put('/users/:id',
  [
    param('id').isInt({ min: 1 }).withMessage('id must be a positive integer'),
    body('name').optional().isString().trim().isLength({ min: 2 }),
    body('email').optional().isEmail(),
    body('age').optional().isInt({ min: 0 })
  ],
  (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(422).json(error('Validation failed', errors.array()));
    }
    const id = Number(req.params.id);
    const user = users.find(u => u.id === id);
    if (!user) return res.status(404).json(error('User not found'));
    const { name, email, age } = req.body;
    if (name !== undefined) user.name = name;
    if (email !== undefined) user.email = email;
    if (age !== undefined) user.age = Number(age);
    res.json(success(user, 'User updated'));
});

// DELETE /users/:id - delete user
app.delete('/users/:id',
  [
    param('id').isInt({ min: 1 }).withMessage('id must be a positive integer')
  ],
  (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json(error('Invalid parameter', errors.array()));
    }
    const id = Number(req.params.id);
    const idx = users.findIndex(u => u.id === id);
    if (idx === -1) return res.status(404).json(error('User not found'));
    const removed = users.splice(idx,1)[0];
    res.json(success(removed, 'User deleted'));
});

// Healthcheck
app.get('/', (req, res) => res.json(success({ uptime: process.uptime() }, 'Service healthy')));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});
