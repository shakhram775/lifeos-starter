import { Router } from 'express';
import { PrismaClient } from '@prisma/client';

export default function(prisma: PrismaClient) {
  const router = Router();

  router.post('/items', async (req, res) => {
    const { type, ciphertext, hint } = req.body;
    const userId = 'demo-user';
    const user = await prisma.user.upsert({
      where: { email: 'demo@lifeos.local' },
      update: {},
      create: { email: 'demo@lifeos.local', name: 'Demo User', id: userId }
    });
    const item = await prisma.vaultItem.create({
      data: { userId: user.id, type, ciphertext: Buffer.from(ciphertext, 'base64'), hint }
    });
    res.status(201).json({ id: item.id });
  });

  router.get('/items', async (req, res) => {
    const items = await prisma.vaultItem.findMany({ select: { id: true, type: true, hint: true, createdAt: true }});
    res.json(items);
  });

  return router;
}
