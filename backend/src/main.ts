import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import bodyParser from 'body-parser';
import { PrismaClient } from '@prisma/client';
import tasksRouter from './tasks/tasks.router';
import convRouter from './conversations/conversations.router';
import vaultRouter from './vault/vault.router';
import aiRouter from './ai/ai.router';

dotenv.config();
const app = express();
const prisma = new PrismaClient();

app.use(cors());
app.use(bodyParser.json());

app.use('/api/v1/tasks', tasksRouter(prisma));
app.use('/api/v1/conversations', convRouter(prisma));
app.use('/api/v1/vault', vaultRouter(prisma));
app.use('/api/v1/ai', aiRouter(prisma));

app.get('/api/v1/dashboard', async (req, res) => {
  const tasks = await prisma.task.findMany({ take: 10 });
  const schedule = [
    { id: 'evt-1', title: 'Meeting with Team', start_at: new Date().toISOString(), end_at: new Date(Date.now()+3600000).toISOString() }
  ];
  res.json({ tasks, schedule });
});

const port = process.env.PORT || 4000;
app.listen(port, () => {
  console.log(`Backend listening on ${port}`);
});
