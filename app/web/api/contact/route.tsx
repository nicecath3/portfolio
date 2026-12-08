import { Resend } from 'resend';
import { escapeHtml } from '@/app/web/api/contact/support';
import { verifyEmail } from '@/app/web/components/contact/support';

const resend = new Resend(process.env.RESEND_API_KEY);

// 폼의 maxLength와 같은 값 — 클라이언트를 거치지 않은 요청도 같은 기준으로 막음
const LIMITS = { name: 50, email: 254, message: 2000 };

const isValidField = (value: unknown, max: number): value is string =>
  typeof value === 'string' && value.trim().length > 0 && value.length <= max;

export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  const { name, email, message } = body ?? {};

  if (
    !isValidField(name, LIMITS.name) ||
    !isValidField(email, LIMITS.email) ||
    !verifyEmail(email) ||
    !isValidField(message, LIMITS.message)
  ) {
    return Response.json({ error: 'invalid input' }, { status: 400 });
  }

  const { data, error } = await resend.emails.send({
    from: 'onboarding@resend.dev',
    to: 'nicecath3@gmail.com',
    // 받은 메일에서 바로 "답장"하면 문의한 사람에게 가도록
    replyTo: email,
    subject: `[문의] ${escapeHtml(name)}님의 메시지`,
    html: `
      <p><strong>이름:</strong> ${escapeHtml(name)}</p>
      <p><strong>이메일:</strong> ${escapeHtml(email)}</p>
      <p><strong>내용:</strong> ${escapeHtml(message)}</p>
    `,
  });

  if (error) {
    return Response.json({ error }, { status: 400 });
  }

  return Response.json({ data });
}
