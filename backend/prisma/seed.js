const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
  await prisma.user.upsert({
    where: { email: 'demo@lifeos.local' },
    update: {},
    create: { email: 'demo@lifeos.local', name: 'Demo User', id: 'demo-user' }
  });

  await prisma.task.createMany({ data: [
    { id: 'task-1', userId: 'demo-user', title: 'Welcome to LifeOS', description: 'This is a demo task' },
    { id: 'task-2', userId: 'demo-user', title: 'Try the chat', description: 'Ask the assistant to create a task' }
  ]});
}

main().catch(e => { console.error(e); process.exit(1); }).finally(() => prisma.$disconnect());
