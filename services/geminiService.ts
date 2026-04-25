import { GoogleGenAI, Type } from "@google/genai";
import { Question } from '../types';
import { TOTAL_QUESTIONS } from '../constants';

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const quizSchema = {
    type: Type.ARRAY,
    items: {
      type: Type.OBJECT,
      properties: {
        question: { type: Type.STRING, description: 'Nội dung câu hỏi.' },
        options: {
          type: Type.ARRAY,
          items: { type: Type.STRING },
          description: 'Mảng chứa các lựa chọn trả lời. Gồm 4 lựa chọn cho câu hỏi trắc nghiệm, và 2 lựa chọn ("Đúng", "Sai") cho câu hỏi đúng/sai.'
        },
        correctAnswer: {
          type: Type.STRING,
          description: 'Câu trả lời đúng, phải là một trong các chuỗi trong mảng options.'
        },
        type: {
          type: Type.STRING,
          description: "Loại câu hỏi, là 'multiple_choice' hoặc 'true_false'."
        },
        image_prompt: {
          type: Type.STRING,
          description: "Một câu lệnh (prompt) ngắn gọn bằng tiếng Anh để tạo hình ảnh minh họa cho câu hỏi. Ví dụ: 'A cute cartoon drawing of the Earth spinning', 'A colorful drawing of a musical note'."
        }
      },
      required: ['question', 'options', 'correctAnswer', 'type', 'image_prompt']
    }
  };

export const generateQuizQuestions = async (subject: string): Promise<Question[]> => {
    const prompt = `Bạn là một AI thân thiện chuyên tạo câu hỏi trắc nghiệm cho học sinh tiểu học ở Việt Nam.
Hãy tạo ra ${TOTAL_QUESTIONS} câu hỏi kiến thức vui và đơn giản về chủ đề: "${subject}".
Các câu hỏi phải phù hợp với lứa tuổi tiểu học.
Bao gồm cả câu hỏi trắc nghiệm (4 lựa chọn) và câu hỏi đúng/sai.
Đối với mỗi câu hỏi, hãy tạo một 'image_prompt'. Đây là một câu lệnh ngắn gọn, bằng tiếng Anh, mô tả một hình ảnh minh họa đơn giản, vui nhộn và phù hợp với nội dung câu hỏi. Câu lệnh này sẽ được dùng để tạo ảnh. Ví dụ: 'A cute cartoon sun smiling', 'A simple drawing of a red apple'.
Ngôn ngữ của câu hỏi và câu trả lời phải là tiếng Việt, dễ hiểu cho trẻ em.
Trả về câu trả lời dưới dạng một mảng JSON. Không bao gồm bất kỳ văn bản nào trước hoặc sau mảng JSON.
Chỉ trả về mảng JSON.`;

    try {
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: prompt,
            config: {
              responseMimeType: "application/json",
              responseSchema: quizSchema,
            },
        });

        const jsonText = response.text.trim();
        const questions = JSON.parse(jsonText);
        
        if (!Array.isArray(questions) || questions.length === 0) {
            throw new Error("API did not return a valid array of questions.");
        }

        // Basic validation of question structure
        return questions.filter(q => 
            q.question && Array.isArray(q.options) && q.options.length > 0 && q.correctAnswer && q.type && q.image_prompt
        );

    } catch (error) {
        console.error("Error generating quiz questions:", error);
        throw new Error("Không thể tạo câu hỏi. Con hãy thử lại nhé.");
    }
};

export const generateImage = async (prompt: string): Promise<string> => {
    try {
        const response = await ai.models.generateImages({
            model: 'imagen-4.0-generate-001',
            prompt: `${prompt}, simple, cute, cartoon style, for kids, vibrant colors`,
            config: {
              numberOfImages: 1,
              outputMimeType: 'image/jpeg',
              aspectRatio: '16:9',
            },
        });
        
        if (response.generatedImages && response.generatedImages.length > 0) {
            const base64ImageBytes: string = response.generatedImages[0].image.imageBytes;
            return `data:image/jpeg;base64,${base64ImageBytes}`;
        } else {
            throw new Error("Image generation failed, no images returned.");
        }
    } catch (error) {
        console.error("Error generating image:", error);
        return "";
    }
};