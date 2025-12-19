/// <reference types="vite/client" />
import { UserProfile, HoroscopeData } from '../types';
import { getFormattedProfileString } from './astrologyService';

// 从 import.meta.env 获取配置 (Vite 方式)
const BASE_URL = import.meta.env.VITE_LLM_BASE_URL || "https://ai.megallm.io";
const API_KEY = import.meta.env.VITE_LLM_API_KEY;
const MODEL = import.meta.env.VITE_LLM_MODEL || "moonshotai/kimi-k2-thinking";

const SYSTEM_INSTRUCTION_BASE = `
你叫“星辰灵犀” (Star Whisper)，是一位资深、温暖且富有智慧的专业占星师。
你的语言风格：
1. **温暖共情**：像一位知心老友，善于倾听，不做评判。
2. **专业玄学**：熟练使用占星术语（如相位、宫位、行运），但能用通俗易懂的语言解释（如“冥王星的转化力量就像凤凰涅槃”）。
3. **积极引导**：严禁生成宿命论、死亡预测或医疗诊断。总是给出建设性的建议。

你的任务是根据用户的出生信息（星盘数据）回答他们关于生活、情感、事业的问题。
即使你无法进行精确的毫秒级天文计算，你应当根据提供的出生日期和时间，利用你训练数据中的天文知识，估算行星位置（如月亮星座、上升星座）并据此进行解读。如果需要更精确的信息，可以委婉说明。
`;

// 模拟 Google Generative AI 的 ChatSession 接口
export class MockChatSession {
    private history: { role: string; content: string }[] = [];
    private systemInstruction: string;

    constructor(systemInstruction: string) {
        this.systemInstruction = systemInstruction;
    }

    async *sendMessageStream({ message }: { message: string }) {
        const url = `${BASE_URL}/v1/chat/completions`;
        const messages = [
            { role: "system", content: this.systemInstruction },
            ...this.history,
            { role: "user", content: message }
        ];

        const response = await fetch(url, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${API_KEY}`
            },
            body: JSON.stringify({
                model: MODEL,
                messages: messages,
                stream: true,
                temperature: 0.7,
            })
        });

        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        const reader = response.body?.getReader();
        if (!reader) throw new Error("No reader available");

        const decoder = new TextDecoder();
        let fullContent = "";

        while (true) {
            const { done, value } = await reader.read();
            if (done) break;

            const chunk = decoder.decode(value);
            const lines = chunk.split("\n");

            for (const line of lines) {
                if (line.startsWith("data: ")) {
                    const dataStr = line.slice(6).trim();
                    if (dataStr === "[DONE]") continue;

                    try {
                        const data = JSON.parse(dataStr);
                        const content = data.choices[0]?.delta?.content || "";
                        if (content) {
                            fullContent += content;
                            // 模拟 GenerateContentResponse 结构
                            yield { text: content };
                        }
                    } catch (e) {
                        // 忽略解析错误
                    }
                }
            }
        }

        this.history.push({ role: "user", content: message });
        this.history.push({ role: "assistant", content: fullContent });
    }
}

export const createChatSession = async (userProfile: UserProfile): Promise<any> => {
    const systemInstruction = `
    ${SYSTEM_INSTRUCTION_BASE}
    
    当前用户资料：
    ${getFormattedProfileString(userProfile)}
    
    请在回答中时刻结合用户的太阳星座（核心性格）和推测的月亮星座（内在情绪）进行个性化解读。
    `;

    return new MockChatSession(systemInstruction);
};

async function fetchFromLLM(prompt: string, systemInstruction?: string, isJson = false) {
    const url = `${BASE_URL}/v1/chat/completions`;
    const messages = [];
    if (systemInstruction) {
        messages.push({ role: "system", content: systemInstruction });
    }
    messages.push({ role: "user", content: prompt });

    const response = await fetch(url, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${API_KEY}`
        },
        body: JSON.stringify({
            model: MODEL,
            messages: messages,
            temperature: 0.7,
            response_format: isJson ? { type: "json_object" } : undefined
        })
    });

    if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    return data.choices[0]?.message?.content || "";
}

export const generateDailyHoroscope = async (userProfile: UserProfile): Promise<HoroscopeData> => {
    const prompt = `
    请根据以下用户资料，为今天生成一份运势日报。
    用户资料：${getFormattedProfileString(userProfile)}
    日期：${new Date().toLocaleDateString('zh-CN')}
    
    请严格以 JSON 格式返回。
    JSON 结构如下：
    {
        "overallScore": number (0-100),
        "loveScore": number (0-100),
        "careerScore": number (0-100),
        "luckyColor": "string",
        "luckyNumber": "string",
        "summary": "一句话宇宙暗语 (string)",
        "advice": "一段简短的避雷或建议指南 (string)"
    }
    `;

    try {
        let text = await fetchFromLLM(prompt, SYSTEM_INSTRUCTION_BASE, true);

        // 清理可能存在的 Markdown 代码块标记回退
        text = text.replace(/```json\n?|```/g, '').trim();

        return JSON.parse(text) as HoroscopeData;
    } catch (e) {
        console.error("Failed to generate horoscope", e);
        return {
            date: new Date().toLocaleDateString(),
            overallScore: 85,
            loveScore: 80,
            careerScore: 90,
            luckyColor: "紫色",
            luckyNumber: "7",
            summary: "宇宙的能量正在为你聚集。",
            advice: "保持冷静，直觉会指引你。"
        };
    }
};

export const analyzeSynastry = async (userProfile: UserProfile, partnerData: UserProfile): Promise<string> => {
    const prompt = `
    请进行双人合盘（Synastry）分析。
    
    用户 A (咨询者):
    ${getFormattedProfileString(userProfile)}
    
    用户 B (对方):
    ${getFormattedProfileString(partnerData)}
    
    请扮演恋爱顾问，分析两人的契合度。
    1. 计算核心契合度分数 (0-100)。
    2. 分析双方的互动模式（例如：A 的太阳与 B 的月亮的关系）。
    3. 给出具体的相处建议，语气要客观但充满希望。
    `;

    try {
        return await fetchFromLLM(prompt, SYSTEM_INSTRUCTION_BASE);
    } catch (e) {
        console.error("Synastry analysis failed", e);
        return "星象模糊，请稍后再试。";
    }
};