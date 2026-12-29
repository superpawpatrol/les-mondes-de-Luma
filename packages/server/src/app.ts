import path from 'node:path';
import fs from 'node:fs';
import Fastify from 'fastify';
import fastifyStatic from '@fastify/static';
import { LumaStore } from './db/store.js';

export interface AppOptions {
  dbPath: string;
  adminPin: string;
  clientDistDir?: string;
}

export function buildApp(options: AppOptions) {
  const app = Fastify({ logger: false });
  const store = new LumaStore(options.dbPath);

  const requireAdmin = (pinHeader: string | string[] | undefined): boolean =>
    typeof pinHeader === 'string' && pinHeader === options.adminPin;

  app.get('/api/health', async () => ({ status: 'ok', offlineReady: true }));
  app.get('/api/settings', async () => store.getSettings());
  app.put('/api/settings', async (req) => store.saveSettings(req.body));

  app.post('/api/sessions', async (req, reply) => {
    const created = store.createSession(req.body);
    return reply.code(201).send(created);
  });

  app.post('/api/sessions/:id/attempts', async (req, reply) => {
    const { id } = req.params as { id: string };
    const result = store.submitAttempt(id, req.body);
    if (result.conflict) return reply.code(409).send(result);
    return reply.code(200).send(result);
  });

  app.get('/api/admin/export', async (req, reply) => {
    if (!requireAdmin(req.headers['x-luma-admin-pin'])) {
      return reply.code(403).send({ error: 'ADMIN_REQUIRED' });
    }
    return store.exportBackup();
  });

  app.post('/api/admin/restore', async (req, reply) => {
    if (!requireAdmin(req.headers['x-luma-admin-pin'])) {
      return reply.code(403).send({ error: 'ADMIN_REQUIRED' });
    }
    try {
      const res = store.restoreBackup(req.body);
      return reply.code(200).send({ restored: true, ...res });
    } catch {
      return reply.code(400).send({ error: 'INVALID_BACKUP' });
    }
  });

  if (options.clientDistDir && fs.existsSync(options.clientDistDir)) {
    app.register(fastifyStatic, { root: path.resolve(options.clientDistDir) });
  }

  app.addHook('onClose', async () => {
    store.close();
  });

  return { app, store };
}
