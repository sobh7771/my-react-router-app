import { Hono } from 'hono';
import { createHonoServer } from 'react-router-hono-server/bun';

export const api = new Hono();

api.get('/hello', (c) => c.json({ message: 'Hello from API!' }));
api.get('/users', (c) => c.json([{ id: 1, name: 'Alice' }]));

export default await createHonoServer({
  port: 3000,
  beforeAll: (app) => {
    // Mount API under /api
    app.route('/api', api);
  },
  // If you need WebSockets, use configure instead
  // configure: async (app, { upgradeWebSocket }) => { ... }
});
