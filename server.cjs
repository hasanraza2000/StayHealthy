const express = require('express')
const cors = require('cors')
const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')
const fs = require('fs/promises')
const path = require('path')
const crypto = require('crypto')

const app = express()
const PORT = process.env.PORT || 5000
const JWT_SECRET = process.env.JWT_SECRET

if (!JWT_SECRET) {
  console.error('JWT_SECRET is missing')
  process.exit(1)
}

const DATA_DIR = path.join(__dirname, 'data')
const USERS_FILE = path.join(DATA_DIR, 'users.json')

app.use(cors())
app.use(express.json())

async function readUsers() {
  await fs.mkdir(DATA_DIR, { recursive: true })

  try {
    const data = await fs.readFile(USERS_FILE, 'utf8')
    return JSON.parse(data)
  } catch (error) {
    if (error.code === 'ENOENT') {
      await fs.writeFile(USERS_FILE, '[]')
      return []
    }
    throw error
  }
}

async function saveUsers(users) {
  await fs.mkdir(DATA_DIR, { recursive: true })
  await fs.writeFile(USERS_FILE, JSON.stringify(users, null, 2))
}

app.get('/', (req, res) => {
  res.json({ message: 'StayHealthy API is running!' })
})

app.post('/api/auth/register', async (req, res) => {
  try {
    const { name, email, password, role } = req.body

    if (
      typeof name !== 'string' ||
      typeof email !== 'string' ||
      typeof password !== 'string' ||
      !name.trim() ||
      !email.trim() ||
      !password
    ) {
      return res.status(400).json({
        message: 'Name, email and password are required.'
      })
    }

    if (password.length < 8) {
      return res.status(400).json({
        message: 'Password must contain at least 8 characters.'
      })
    }

    const normalizedEmail = email.trim().toLowerCase()
    const users = await readUsers()

    if (users.some(user => user.email === normalizedEmail)) {
      return res.status(409).json({
        message: 'Email already registered.'
      })
    }

    const hashedPassword = await bcrypt.hash(password, 12)

    const newUser = {
      id: crypto.randomUUID(),
      name: name.trim(),
      email: normalizedEmail,
      password: hashedPassword,
      role: role === 'Doctor' ? 'Doctor' : 'Patient'
    }

    users.push(newUser)
    await saveUsers(users)

    const token = jwt.sign(
      { id: newUser.id, email: newUser.email, role: newUser.role },
      JWT_SECRET,
      { expiresIn: '1d' }
    )

    res.status(201).json({
      message: 'Registration successful!',
      token,
      user: {
        id: newUser.id,
        name: newUser.name,
        email: newUser.email,
        role: newUser.role
      }
    })
  } catch (error) {
    console.error(error)
    res.status(500).json({ message: 'Registration server error.' })
  }
})

app.post('/api/auth/login', async (req, res) => {
  try {
    const { email, password } = req.body

    if (
      typeof email !== 'string' ||
      typeof password !== 'string' ||
      !email.trim() ||
      !password
    ) {
      return res.status(400).json({
        message: 'Email and password are required.'
      })
    }

    const users = await readUsers()
    const normalizedEmail = email.trim().toLowerCase()

    const user = users.find(item => item.email === normalizedEmail)

    if (!user || !(await bcrypt.compare(password, user.password))) {
      return res.status(401).json({
        message: 'Invalid email or password.'
      })
    }

    const token = jwt.sign(
      { id: user.id, email: user.email, role: user.role },
      JWT_SECRET,
      { expiresIn: '1d' }
    )

    res.json({
      message: 'Login successful!',
      token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role
      }
    })
  } catch (error) {
    console.error(error)
    res.status(500).json({ message: 'Login server error.' })
  }
})

app.listen(PORT, '0.0.0.0', () => {
  console.log(`StayHealthy API running on port ${PORT}`)
})
