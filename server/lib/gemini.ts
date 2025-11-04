import { GoogleGenerativeAI } from "@google/generative-ai";

const API_KEY = process.env.GEMINI_API_KEY;

if (!API_KEY) {
  console.warn("GEMINI_API_KEY not found. AI generation will not work.");
}

const genAI = API_KEY ? new GoogleGenerativeAI(API_KEY) : null;

export interface GenerateQuestionsRequest {
  topic: string;
  level: string;
  multipleChoiceCount: number;
  trueFalseCount: number;
  essayCount: number;
  specification?: string;
}

export interface Question {
  type: "multiple_choice" | "true_false" | "essay";
  question: string;
  options?: string[];
  correctAnswer?: string | boolean[];
  explanation?: string;
}

export async function generateQuestions(
  request: GenerateQuestionsRequest
): Promise<Question[]> {
  if (!genAI) {
    throw new Error("Gemini API key not configured");
  }

  const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

  const prompt = `Bạn là một chuyên gia ra đề thi. Hãy tạo câu hỏi cho đề kiểm tra với các yêu cầu sau:

Chủ đề: ${request.topic}
Mức độ: ${request.level}
${request.specification ? `Yêu cầu cần đạt: ${request.specification}` : ""}

Số lượng câu hỏi:
- Trắc nghiệm 4 đáp án: ${request.multipleChoiceCount} câu
- Câu đúng/sai (4 ý): ${request.trueFalseCount} câu
- Tự luận: ${request.essayCount} câu

Hãy trả về kết quả dưới dạng JSON array với format:
[
  {
    "type": "multiple_choice",
    "question": "Câu hỏi...",
    "options": ["A. ...", "B. ...", "C. ...", "D. ..."],
    "correctAnswer": "A",
    "explanation": "Giải thích..."
  },
  {
    "type": "true_false",
    "question": "Nhận định chính...",
    "statements": [
      {"text": "Ý 1...", "correct": true},
      {"text": "Ý 2...", "correct": false},
      {"text": "Ý 3...", "correct": true},
      {"text": "Ý 4...", "correct": false}
    ],
    "explanation": "Giải thích..."
  },
  {
    "type": "essay",
    "question": "Câu hỏi tự luận...",
    "suggestedAnswer": "Gợi ý trả lời...",
    "rubric": "Tiêu chí chấm điểm..."
  }
]

Lưu ý:
- Câu hỏi phải phù hợp với mức độ ${request.level}
- Nội dung chính xác, rõ ràng
- Đáp án đúng và có giải thích
- QUAN TRỌNG: Chỉ trả về JSON array, không thêm text hay markdown nào khác`;

  const result = await model.generateContent(prompt);
  const response = result.response;
  const text = response.text();

  try {
    // Extract JSON from markdown code blocks if present
    let jsonText = text.trim();
    if (jsonText.startsWith("```json")) {
      jsonText = jsonText.replace(/^```json\n/, "").replace(/\n```$/, "");
    } else if (jsonText.startsWith("```")) {
      jsonText = jsonText.replace(/^```\n/, "").replace(/\n```$/, "");
    }

    const questions = JSON.parse(jsonText);
    return questions;
  } catch (error) {
    console.error("Failed to parse Gemini response:", text);
    throw new Error("Failed to parse AI response. Please try again.");
  }
}
