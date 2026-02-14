
import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export async function getDetailedAnalysis(score: number, label: string) {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `用户在一个名为“颜狗程度测试”的心理测试中得到了 ${score} 分（总分100）。他的等级是“${label}”。
      请根据这个得分和等级，写一段简短、幽默、毒舌但不失礼貌的性格分析（约100字）。
      语气要像闺蜜或者损友在开玩笑，多用一些中文社交媒体流行语（比如：绝绝子、尊嘟假嘟、颜值即正义、恋爱脑等）。`,
    });
    return response.text;
  } catch (error) {
    console.error("Gemini analysis error:", error);
    return "分析器由于审美疲劳暂时罢工了，但你的独特气质已经震撼了全场。";
  }
}
