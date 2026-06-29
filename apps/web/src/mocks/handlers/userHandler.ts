import { http, HttpResponse, delay } from 'msw';
import { data } from '../data';

export const userHandler = [
  http.post('/api/auth/login', async ({ request }) => {
    const { email, password } = (await request.json()) as {
      email?: string;
      password?: string;
    };

    if (!email || !password) {
      return HttpResponse.json(
        { message: 'Email and password are required' },
        { status: 400 }
      );
    }

    // Validate if the user exists and the password matches
    const user = data.users.find(
      (u) => u.email === email && u.password === password
    );

    await delay(300); // Simulate network latency

    if (!user) {
      return HttpResponse.json(
        { message: 'Invalid email or password' },
        { status: 401 }
      );
    }

    return HttpResponse.json(
      {
        email: user.email,
        token: 'mock-jwt-token-12345',
      },
      { status: 200 }
    );
  }),
];
