import { Router } from 'express';
import { PrismaClient } from '@prisma/client';

export default function(prisma: PrismaClient) {
  const router = Router();

  // list
  router.get('/', async (req, res) => {
    const tasks = await prisma.task.findMany({ orderBy: { createdAt: 'desc' } });
    res.json(tasks);
  });

  // create
  router.post('/', async (req, res) => {
    const { title, description, dueDate } = req.body;
    const userId = req.body.userId || 'demo-user';
    const user = await prisma.user.upsert({
      where: { email: 'demo@lifeos.local' },
      update: {},
      create: { email: 'demo@lifeos.local', name: 'Demo User', id: userId }
    });
    const task = await prisma.task.create({ data: { title, description, dueDate: dueDate ? new Date(dueDate) : null, userId: user.id } });
    res.status(201).json(task);
  });

  return router;
}
