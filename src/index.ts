import {Agent} from '@mariozechner/pi-agent-core';
import {getModel} from '@mariozechner/pi-ai';
import dotenv from 'dotenv'; 

// 加载.env
dotenv.config();

const agent = new Agent({
    initialState: {
        systemPrompt: 'you are a helpful assistant.',
        model: getModel('openai', 'gpt-4-turbo'),
        thinkingLevel: 'off',
    },
    getApiKey: () => process.env.DASHSCOPE_API_KEY,
});

// 阿里云百炼openai兼容地址
agent.state.model.baseUrl='https://dashscope.aliyuncs.com/compatible-mode/v1'
agent.state.model.id = 'qwen3.6-plus';
agent.state.model.maxTokens = 500000;

// subscribe
agent.subscribe(async (event, signal) => {
    let assistant_started = false;
    if (event.type === 'message_start' && event.message.role === 'assistant' && !assistant_started) {
        assistant_started = true;
        process.stdout.write('Assistant: ');
    } else if (event.type === 'message_update' && event.assistantMessageEvent.type == 'text_delta') {
        process.stdout.write(event.assistantMessageEvent.delta);
    }
});

async function main() {
    while (true) {
        // 从命令行接收输入
        process.stdout.write('User: ');
        const input = await new Promise<string>((resolve) => {
            process.stdin.once('data', (data) => {
                resolve(data.toString().trim());
            });
        });
        await agent.prompt(input);
        process.stdout.write('\n');
    }   
}

await main()