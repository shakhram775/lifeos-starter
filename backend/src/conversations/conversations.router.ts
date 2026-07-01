import { Router } from 'express';
import { PrismaClient } from '@prisma/client';
import { mockAssistantReply } from '../ai/mock';

export default function(prisma: PrismaClient) {
  const router = Router();

  router.post('/', async (req, res) => {
    const userId = 'demo-user';
    const conv = await prisma.conversation.create({ data: { userId, title: req.body.title || 'Chat' }});
    res.status(201).json(conv);
  });

  router.post('/:id/messages', async (req, res) => {
    const { id } = req.params;
    const { role, text } = req.body;
    await prisma.message.create({ data: { conversationId: id, role, text }});
    const reply = mockAssistantReply(text);
    const msg = await prisma.message.create({ data: { conversationId: id, role: 'assistant', text: reply }});
    res.json({ assistant: msg });
  });

  return router;
}
