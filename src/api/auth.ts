// Mock API for user authentication
// In production, replace these with actual backend API calls

interface RegisterData {
  email: string;
  password: string;
}

interface LoginData {
  email: string;
  password: string;
}

interface User {
  id: string;
  email: string;
  createdAt: string;
}

// Simulate database with localStorage
const USERS_KEY = 'mock_users_db';

// Initialize demo user
function initializeDemoUser() {
  const users = getUsers();
  const demoEmail = 'demo@example.com';
  
  // Check if demo user already exists
  const demoExists = users.find(u => u.email === demoEmail);
  if (!demoExists) {
    const demoUser = {
      id: 'demo_user_id',
      email: demoEmail,
      createdAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(), // 7 days ago
      passwordHash: hashPassword('demo123'),
    };
    users.push(demoUser);
    saveUsers(users);
  }
}

function getUsers(): User[] {
  const users = localStorage.getItem(USERS_KEY);
  return users ? JSON.parse(users) : [];
}

function saveUsers(users: User[]) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

// Hash password (mock - in production use bcrypt on backend)
function hashPassword(password: string): string {
  // This is a mock hash - DO NOT use in production
  return btoa(password + '_hashed_' + password.length);
}

// Simulate network delay
function delay(ms: number = 800) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

export async function registerUser(data: RegisterData): Promise<User> {
  await delay();

  initializeDemoUser(); // Ensure demo user exists

  const users = getUsers();

  // Check if email already exists
  const existingUser = users.find(u => u.email.toLowerCase() === data.email.toLowerCase());
  if (existingUser) {
    throw new Error('Email đã được sử dụng. Vui lòng chọn email khác.');
  }

  // Validate email format
  const emailRegex = /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i;
  if (!emailRegex.test(data.email)) {
    throw new Error('Email không hợp lệ');
  }

  // Validate password
  if (data.password.length < 6) {
    throw new Error('Mật khẩu phải có ít nhất 6 ký tự');
  }

  // Create new user
  const newUser: User = {
    id: Math.random().toString(36).substr(2, 9),
    email: data.email,
    createdAt: new Date().toISOString(),
  };

  // Store user with hashed password
  const userWithPassword = {
    ...newUser,
    passwordHash: hashPassword(data.password),
  };

  users.push(userWithPassword);
  saveUsers(users);

  // Return user without password
  return newUser;
}

export async function loginUser(data: LoginData): Promise<User> {
  await delay();

  initializeDemoUser(); // Ensure demo user exists

  const users = getUsers();

  // Find user by email
  const user = users.find(u => u.email.toLowerCase() === data.email.toLowerCase());
  if (!user) {
    throw new Error('Email hoặc mật khẩu không đúng');
  }

  // Check password (mock verification)
  const hashedInput = hashPassword(data.password);
  if ((user as any).passwordHash !== hashedInput) {
    throw new Error('Email hoặc mật khẩu không đúng');
  }

  // Return user without password
  const { passwordHash, ...userWithoutPassword } = user as any;
  return userWithoutPassword;
}

// Get all registered users (for debugging/admin)
export async function getRegisteredUsers(): Promise<User[]> {
  await delay(300);
  initializeDemoUser(); // Ensure demo user exists
  const users = getUsers();
  return users.map(({ passwordHash, ...user }: any) => user);
}

// Clear all users (for testing)
export function clearAllUsers() {
  localStorage.removeItem(USERS_KEY);
}