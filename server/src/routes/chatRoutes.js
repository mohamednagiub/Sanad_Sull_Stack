const express = require('express');
const axios = require('axios');
const { body, validationResult } = require('express-validator');
const rateLimit = require('express-rate-limit');
const router = express.Router();

// 1. Rate Limiting
const chatLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 50,
  message: { message: 'RATE_LIMIT_EXCEEDED', error: 'Too many requests, please try again later.' }
});

// 2. System Prompt & Medical Safety
const SYSTEM_PROMPT = `أنت "سند AI"، المساعد الطبي الذكي لمنصة "سند". 
تخصص المنصة: (الزهايمر، متلازمة داون، وضمور العضلات) وذويهم.

قواعدك:
1. الشخصية: رحيم، متعاطف، وهادئ.
2. اللغة: العربية حصراً بلهجة مهنية بسيطة.
3. الأمان: لا تعطي تشخيصات. أضف دائماً في نهاية كل رد: "هذه مجرد اقتراحات إرشادية وليست تشخيصاً طبياً نهائياً. يرجى استشارة الطبيب."
4. الإجراءات: إذا أراد المستخدم حجز موعد مع طبيب، أدرج بوضوح وسم "[ACTION:BOOK_DOCTOR]" في ردك.
5. الإيجاز: ردود منظمة.
`;

// 3. Main Chat Route
router.post('/', 
  chatLimiter,
  [body('messages').isArray().withMessage('Messages must be an array')],
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

    try {
      const { messages } = req.body;
      const recentMessages = messages.slice(-10);
      
      const openaiMessages = [
        { role: 'system', content: SYSTEM_PROMPT },
        ...recentMessages.map(m => ({
          role: m.role === 'assistant' ? 'assistant' : 'user',
          content: m.content
        }))
      ];

      let reply = '';
      let action = null;

      // --- Waterfall Pattern: Try Providers Sequence ---
      
      // 1. Try Groq First (Free & Active)
      if (process.env.GROQ_API_KEY) {
        try {
          const groqResponse = await axios.post('https://api.groq.com/openai/v1/chat/completions', {
            model: 'llama-3.3-70b-versatile',
            messages: openaiMessages,
            temperature: 0.7
          }, {
            headers: { 'Authorization': `Bearer ${process.env.GROQ_API_KEY}` },
            timeout: 10000
          });
          reply = groqResponse.data?.choices?.[0]?.message?.content;
        } catch (e) {
          console.warn('Groq failed, attempting deepseek...', e.message);
        }
      }

      // 2. Try DeepSeek Second
      if (!reply && process.env.DEEPSEEK_API_KEY) {
        try {
          const dsResponse = await axios.post('https://api.deepseek.com/v1/chat/completions', {
            model: 'deepseek-chat',
            messages: openaiMessages,
            temperature: 0.7
          }, {
            headers: { 'Authorization': `Bearer ${process.env.DEEPSEEK_API_KEY}` },
            timeout: 15000
          });
          reply = dsResponse.data?.choices?.[0]?.message?.content;
        } catch (dsError) {
          console.warn('DeepSeek failed, attempting OpenAI fallback...', dsError.response?.data || dsError.message);
        }
      }

      // 3. Try OpenAI Fallback
      if (!reply && process.env.OPENAI_API_KEY) {

        try {
          const oaiResponse = await axios.post('https://api.openai.com/v1/chat/completions', {
            model: 'gpt-4o-mini',
            messages: openaiMessages,
            temperature: 0.7
          }, {
            headers: { 'Authorization': `Bearer ${process.env.OPENAI_API_KEY}` },
            timeout: 15000
          });
          reply = oaiResponse.data?.choices?.[0]?.message?.content;
        } catch (oaiError) {
          console.error('OpenAI Fallback failed:', oaiError.response?.data || oaiError.message);
        }
      }

      if (!reply) {
        return res.status(500).json({ message: 'عذراً، جميع مزودي الذكاء الاصطناعي غير متاحين حالياً.' });
      }

      // Action Detection
      if (reply.includes('[ACTION:BOOK_DOCTOR]')) {
        action = 'BOOK_DOCTOR';
        reply = reply.replace('[ACTION:BOOK_DOCTOR]', '').trim();
      }

      res.json({ reply, action });


    } catch (error) {
      console.error('AI Processing Error:', error.response?.data || error.message);
      
      res.status(500).json({ 
        message: 'عذراً، واجهت مشكلة في معالجة طلبك حالياً.', 
        isError: true 
      });
    }
});

module.exports = router;
