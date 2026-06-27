import { beforeAll, afterEach, afterAll } from 'vitest';
import { server } from '@/mocks/server';
import '@testing-library/jest-dom';

// Start server before all tests
beforeAll(() => server.listen({ onUnhandledRequest: 'error' }));

// Reset handlers after each test (prevents test cross-contamination)
afterEach(() => server.resetHandlers());

// Clean up after all tests are done
afterAll(() => server.close());
