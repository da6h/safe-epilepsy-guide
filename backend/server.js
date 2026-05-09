const express = require('express');
const sgMail  = require('@sendgrid/mail');
const cors    = require('cors');

const app = express();

// ── Middleware ──────────────────────────────────────────────
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// السماح للموقع بالتواصل مع السيرفر
app.use(cors({
  origin: '*', // بعد رفع الموقع على Netlify غيري * برابط موقعك
  methods: ['POST'],
}));

// ── SendGrid ────────────────────────────────────────────────
sgMail.setApiKey(process.env.SENDGRID_API_KEY);

// ── Route: استقبال الفورم ───────────────────────────────────
app.post('/contact', async (req, res) => {
  const { الاسم, البريد_الإلكتروني, نوع_الرسالة, الصفة, الرسالة } = req.body;

  // تحقق من الحقول المطلوبة
  if (!الاسم || !البريد_الإلكتروني || !الرسالة) {
    return res.status(400).json({ error: 'يرجى ملء جميع الحقول المطلوبة' });
  }

  const msg = {
    to:      process.env.RECEIVER_EMAIL,   // إيميل الاستقبال
    from:    process.env.SENDER_EMAIL,     // إيميل التحقق في SendGrid
    replyTo: البريد_الإلكتروني,
    subject: `[الدليل الآمن] ${نوع_الرسالة || 'رسالة جديدة'} من ${الاسم}`,
    html: `
      <div dir="rtl" style="font-family:Arial,sans-serif;max-width:600px;margin:auto;border:1px solid #e4dff0;border-radius:12px;overflow:hidden;">
        
        <div style="background:linear-gradient(135deg,#4a2d80,#6d4aad);padding:28px 32px;">
          <h2 style="color:#fff;margin:0;font-size:20px;">رسالة جديدة — الدليل الآمن لمرضى الصرع</h2>
        </div>

        <div style="padding:28px 32px;background:#f9f8fc;">

          <table style="width:100%;border-collapse:collapse;">
            <tr>
              <td style="padding:10px 0;border-bottom:1px solid #e4dff0;color:#7a6f8e;font-size:13px;width:140px;">الاسم</td>
              <td style="padding:10px 0;border-bottom:1px solid #e4dff0;color:#1e1630;font-weight:600;">${الاسم}</td>
            </tr>
            <tr>
              <td style="padding:10px 0;border-bottom:1px solid #e4dff0;color:#7a6f8e;font-size:13px;">البريد الإلكتروني</td>
              <td style="padding:10px 0;border-bottom:1px solid #e4dff0;color:#1e1630;font-weight:600;">${البريد_الإلكتروني}</td>
            </tr>
            <tr>
              <td style="padding:10px 0;border-bottom:1px solid #e4dff0;color:#7a6f8e;font-size:13px;">الصفة</td>
              <td style="padding:10px 0;border-bottom:1px solid #e4dff0;color:#1e1630;">${الصفة || 'غير محدد'}</td>
            </tr>
            <tr>
              <td style="padding:10px 0;border-bottom:1px solid #e4dff0;color:#7a6f8e;font-size:13px;">نوع الرسالة</td>
              <td style="padding:10px 0;border-bottom:1px solid #e4dff0;">
                <span style="background:#ede9f8;color:#4a2d80;padding:3px 12px;border-radius:20px;font-size:13px;font-weight:600;">${نوع_الرسالة || 'غير محدد'}</span>
              </td>
            </tr>
          </table>

          <div style="margin-top:24px;">
            <p style="color:#7a6f8e;font-size:13px;margin-bottom:8px;">الرسالة</p>
            <div style="background:#fff;border:1px solid #e4dff0;border-right:4px solid #6d4aad;border-radius:0 8px 8px 0;padding:16px 18px;color:#3d3650;line-height:1.8;font-size:15px;">
              ${الرسالة.replace(/\n/g, '<br>')}
            </div>
          </div>

          <div style="margin-top:20px;padding:12px 16px;background:#ede9f8;border-radius:8px;font-size:12px;color:#7a6f8e;">
            للرد مباشرة على المرسل اضغط "Reply" — سيصل ردك إلى ${البريد_الإلكتروني}
          </div>

        </div>

        <div style="padding:16px 32px;background:#1e1630;text-align:center;">
          <p style="color:rgba(255,255,255,0.45);font-size:12px;margin:0;">الدليل الآمن لمرضى الصرع — جمعية شباب السعودية للصرع</p>
        </div>

      </div>
    `,
  };

  try {
    await sgMail.send(msg);
    return res.status(200).json({ success: true, message: 'تم الإرسال بنجاح' });
  } catch (err) {
    console.error('SendGrid error:', err.response?.body || err.message);
    return res.status(500).json({ error: 'فشل الإرسال، حاول مجدداً' });
  }
});

// ── Health check ────────────────────────────────────────────
app.get('/', (req, res) => {
  res.json({ status: 'ok', service: 'epilepsy-guide-backend' });
});

// ── Start ───────────────────────────────────────────────────
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
