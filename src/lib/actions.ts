'use server';

import { z } from 'zod';
import { redirect } from 'next/navigation';
import { createSession, deleteSession } from './auth';

// This would be a call to your database to find a user.
// For the demo, we'll use a mock user store.
const users: Record<string, { id: string; name: string; username: string; email: string; }> = {
    'user@example.com': { id: 'user_12345', name: 'Demo User', username: 'demouser', email: 'user@example.com' },
};


const loginSchema = z.object({
  email: z.string().email('Invalid email address.'),
  password: z.string().min(1, 'Password cannot be empty.'),
});

const registerSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters.'),
  username: z.string().min(3, 'Username must be at least 3 characters.').regex(/^[a-zA-Z0-9]+$/, 'Username can only contain alphanumeric characters.'),
  email: z.string().email('Invalid email address.'),
  password: z.string().min(6, 'Password must be at least 6 characters.'),
  passwordConfirmation: z.string(),
}).refine((data) => data.password === data.passwordConfirmation, {
    message: "Passwords don't match",
    path: ["passwordConfirmation"],
});


export type AuthState = {
  message?: string;
  errors?: {
    email?: string[];
    password?: string[];
    name?: string[];
    username?: string[];
    passwordConfirmation?: string[];
  };
   fields?: {
    email?: string;
    name?: string;
    username?: string;
  }
};

export async function login(
  prevState: AuthState | undefined,
  formData: FormData
) {
  const validatedFields = loginSchema.safeParse(
    Object.fromEntries(formData.entries())
  );

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
      message: 'Invalid fields. Failed to Login.',
    };
  }

  const { email, password } = validatedFields.data;

  // In a real app, you'd validate credentials against a database
  const user = users[email.toLowerCase()];
  
  const mockPassword = "password123";

  if (!user || password !== mockPassword) {
    const errors: AuthState['errors'] = {};
    if (!user) {
        errors.email = ['No user found with this email.'];
    }
    if (user && password !== mockPassword) {
        errors.password = ['Incorrect password.'];
    }
    return {
        errors,
        message: 'Invalid email or password.'
    };
  }

  try {
    await createSession(user);
  } catch (error) {
    return {
      message: 'Failed to create session.',
    };
  }

  redirect('/dashboard');
}

export async function register(
  prevState: AuthState | undefined,
  formData: FormData
) {
    const data = Object.fromEntries(formData.entries());
    const validatedFields = registerSchema.safeParse(data);

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
      message: 'Invalid fields. Failed to Register.',
      fields: {
          email: data.email as string,
          name: data.name as string,
          username: data.username as string,
      }
    };
  }

  const { email, name, username } = validatedFields.data;

  // In a real app, you would save the user to the database
  // For this demo, we'll add them to our mock user store
  if (users[email.toLowerCase()]) {
      return { 
          message: 'An account with this email already exists.', 
          errors: {email: ['An account with this email already exists.']},
          fields: {
              email: data.email as string,
              name: data.name as string,
              username: data.username as string,
          }
      };
  }
  
  try {
    const user = {
        id: `user_${Date.now()}`,
        name,
        email,
        username
    };
    users[email.toLowerCase()] = user;
    await createSession(user);
  } catch (error) {
    return {
      message: 'Failed to create session.',
    };
  }

  redirect('/dashboard');
}

export async function logout() {
  await deleteSession();
  redirect('/login');
}
