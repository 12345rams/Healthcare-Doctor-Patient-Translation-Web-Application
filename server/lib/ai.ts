import OpenAI from 'openai';

const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY || 'dummy-key',
});

export async function generateSummary(messages: any[]): Promise<string> {
    try {
        // Format conversation for AI
        const conversationText = messages
            .map((msg) => `${msg.role.toUpperCase()}: ${msg.originalText}`)
            .join('\n');

        const prompt = `You are a medical assistant. Analyze the following doctor-patient conversation and provide a concise summary highlighting:
1. Main symptoms mentioned
2. Diagnoses discussed
3. Medications prescribed or mentioned
4. Follow-up actions or recommendations

Conversation:
${conversationText}

Provide a structured summary in the following format:
**Symptoms:** [list]
**Diagnosis:** [list]
**Medications:** [list]
**Follow-up:** [list]

If any category is not applicable, write "None mentioned."`;

        const response = await openai.chat.completions.create({
            model: 'gpt-3.5-turbo',
            messages: [
                {
                    role: 'system',
                    content: 'You are a medical assistant that summarizes doctor-patient conversations.',
                },
                {
                    role: 'user',
                    content: prompt,
                },
            ],
            temperature: 0.3,
            max_tokens: 500,
        });

        return response.choices[0]?.message?.content || 'Unable to generate summary.';
    } catch (error: any) {
        console.error('AI summary error:', error);

        // Fallback summary if OpenAI fails
        return `**Summary**\n\nConversation contains ${messages.length} messages between doctor and patient.\n\n*Note: AI-powered detailed summary is currently unavailable. Please ensure OPENAI_API_KEY is configured.*`;
    }
}
