export function mockAssistantReply(userText: string) {
  if (/schedule|meeting/i.test(userText)) {
    return "I can schedule that. When would you like to meet? I see a free slot tomorrow at 3 PM.";
  }
  if (/summary|summar/i.test(userText)) {
    return "Here's a short summary: (demo) — main points extracted.";
  }
  return "Demo Assistant: I heard you. (This is a mock response). Try asking to 'create a task' or 'summarize the document'.";
}
