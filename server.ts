import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Initialize Gemini API client on server side
  const getGenAI = () => {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error("مفتاح GEMINI_API_KEY غير متوفر في البيئة.");
    }
    return new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  };

  // Health check endpoint
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok", app: "ألم نكن معكم" });
  });

  // API Endpoint: Generate Spiritual & Literary Reflections (مساعد التدبر والخواطر)
  app.post("/api/gemini/reflect", async (req, res) => {
    try {
      const { topic, context } = req.body;
      if (!topic) {
        return res.status(400).json({ error: "الرجاء إدخال الموضوع أو الآية للتدبر" });
      }

      const ai = getGenAI();
      const prompt = `أنت مساعد بلاغي وإيماني لمنصة "ألم نكن معكم"، المتخصصة في التفكّر، التدبر، المروءة، وحفظ الأوقات وإصلاح النفوس بنفس أسلوب الشيخ عبد الرحمن بخش والعلماء الأفاضل.
الموضوع أو النص المطلوب التدبر فيه:
"${topic}"
${context ? `سياق إضافي: ${context}` : ""}

المطلوب: قم بصياغة خاطرة عميقة بليغة باللغة العربية الفصحى. تتسم بالعمق، الطمأنينة، السكينة، والعملية.
أخرج النتيجة كـ JSON محدد بالهيكل التالي:
1. title: عنوان الخاطرة (قصير وجذاب).
2. content: نص الخاطرة (بين 60 إلى 120 كلمة) بلاغة وفصاحة وطمأنينة.
3. actionPoint: لمحة أو توجيه عملي لتطبيقه في الحياة اليومية.
4. hashtag: وشم أو هاشتاق رئيسي يبدأ بـ # وينتهي بـ _! (مثال: #فاجزهما_عن_الإحسان_إحسانًا_!).
5. category: تصنيف الخاطرة (اختاري واحدًا من: "التربية والقيم"، "الإحسان والوالدين"، "الوقت والهمة"، "الصلاة والسكينة"، "العلم والإتقان"، "البصيرة والسريرة").`;

      const response = await ai.models.generateContent({
        model: "gemini-3.6-flash",
        contents: prompt,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              title: { type: Type.STRING },
              content: { type: Type.STRING },
              actionPoint: { type: Type.STRING },
              hashtag: { type: Type.STRING },
              category: { type: Type.STRING },
            },
            required: ["title", "content", "actionPoint", "hashtag", "category"],
          },
        },
      });

      const text = response.text;
      if (!text) {
        throw new Error("لم يتم إرجاع استجابة من الذكاء الاصطناعي.");
      }

      const parsed = JSON.parse(text);
      res.json({ success: true, reflection: parsed });
    } catch (err: any) {
      console.error("Gemini Reflect Error:", err);
      res.status(500).json({
        error: err.message || "حدث خطأ أثناء توليد الخاطرة",
      });
    }
  });

  // API Endpoint: Polish & Format Aphorism for Card Generator
  app.post("/api/gemini/card-text", async (req, res) => {
    try {
      const { text } = req.body;
      if (!text) {
        return res.status(400).json({ error: "النص مطلوب" });
      }

      const ai = getGenAI();
      const prompt = `صغ النص التالي في قالب حكمة أو اقتباس بليغ وموجز جداً ليكون جاهزاً للطباعة والتصميم كبطاقة اقتباس لمنصة "ألم نكن معكم":
"${text}"

أرجع JSON بالهيكل التالي:
1. quote: النص المصاغ بأسلوب بليغ.
2. suggestedHashtag: هاشتاق مميز ينتهي بـ _!.
3. authorName: اسم الكاتب المقترح أو "من درر المنصة".`;

      const response = await ai.models.generateContent({
        model: "gemini-3.6-flash",
        contents: prompt,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              quote: { type: Type.STRING },
              suggestedHashtag: { type: Type.STRING },
              authorName: { type: Type.STRING },
            },
            required: ["quote", "suggestedHashtag", "authorName"],
          },
        },
      });

      const resultText = response.text;
      if (!resultText) {
        throw new Error("لم يتم إرجاع نتيجة.");
      }

      const parsed = JSON.parse(resultText);
      res.json({ success: true, cardData: parsed });
    } catch (err: any) {
      console.error("Gemini Card Text Error:", err);
      res.status(500).json({
        error: err.message || "حدث خطأ أثناء تهيئة بطاقة الاقتباس",
      });
    }
  });

  // Vite development vs production static serve
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`منصة ألم نكن معكم تعمل على المحفز: http://localhost:${PORT}`);
  });
}

startServer();
