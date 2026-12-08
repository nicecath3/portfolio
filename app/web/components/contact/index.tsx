'use client';

import { useState } from 'react';
import { SectionHeader } from '@/app/web/components/sectionHeader';
import './contact.scss';
import {
  ContactLeftInfo,
  verifyEmail,
} from '@/app/web/components/contact/support';
import { sendMessage } from '@/app/web/api/contact';

const CONTACT_EMAIL = 'nicecath3@gmail.com';

export const Contact = () => {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [emailError, setEmailError] = useState(false);
  const [sendError, setSendError] = useState(false);
  // 한 번이라도 거쳐 간 칸만 안내 — 입력 전부터 "입력해주세요"가 뜨지 않게
  const [touched, setTouched] = useState<Record<string, boolean>>({});

  const missingField =
    touched.name && !form.name
      ? '이름을'
      : touched.email && !form.email
        ? '이메일을'
        : touched.message && !form.message
          ? '메시지를'
          : null;

  const handleBlur = (
    e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));

    if (name === 'email' && value && !verifyEmail(value)) setEmailError(true);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    if (e.target.name === 'email' && emailError) setEmailError(false);
    if (sendError) setSendError(false);

    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!verifyEmail(form.email)) {
      setEmailError(true);
      return;
    }

    setSending(true);
    sendMessage(form)
      .then(() => {
        setSent(true);
      })
      .catch(() => {
        setSendError(true);
      })
      .finally(() => {
        setSending(false);
      });
  };

  return (
    <section id="contact" className="section-pad section-pad--alt">
      <div className="contact_container">
        <SectionHeader title="문의" />

        <div className={'grid-container'}>
          <div>
            <p className={'container_left_p'}>
              새로운 프로젝트나 기회에 대해 이야기 나누고 싶으시면 언제든지
              연락해 주세요. 함께 좋은 것을 만들어봐요.
            </p>

            <div className={'container_left_flex_column'}>
              {ContactLeftInfo.map((item) => (
                <div
                  key={item.label}
                  style={{ display: 'flex', alignItems: 'center', gap: '16px' }}
                >
                  <span style={{ color: 'var(--accent-cyan)', width: '20px' }}>
                    {item.icon}
                  </span>

                  <div>
                    <div className={'contact_left_mono_label'}>
                      {item.label}
                    </div>

                    {item.label === 'github' && (
                      <a
                        href={'https://github.com/nicecath3?tab=repositories'}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="contact_left_mono_text"
                      >
                        {item.value}
                      </a>
                    )}
                    {item.label === 'email' && (
                      <a
                        href={`mailto:${item.value}`}
                        className="contact_left_mono_text"
                      >
                        {item.value}
                      </a>
                    )}
                    {item.label === 'tel' && (
                      <a
                        href={`tel:${item.value.replace(/-/g, '')}`}
                        className="contact_left_mono_text"
                      >
                        {item.value}
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="border-glow contact_right_card">
            {sent ? (
              <div className={'send_success'} role="status">
                <div className={'accent_title'}>✓</div>
                <p className={'mono_accent'}>메시지가 전송되었습니다!</p>
                <p className={'mono_muted'}>빠르게 답변 드리겠습니다.</p>
                <button
                  type="button"
                  className={'contact_right_reset'}
                  onClick={() => {
                    setForm({ name: '', email: '', message: '' });
                    setTouched({});
                    setSent(false);
                  }}
                >
                  메시지 더 보내기
                </button>
              </div>
            ) : (
              <form
                className={'contact_right_write'}
                onSubmit={handleSubmit}
                noValidate
              >
                <div>
                  <label className={'mono_label_block'} htmlFor="contact-name">
                    name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    autoComplete="name"
                    maxLength={50}
                    aria-required="true"
                    value={form.name}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    placeholder="이름"
                    className={'contact_right_input'}
                  />
                </div>

                <div>
                  <label className={'mono_label_block'} htmlFor="contact-email">
                    email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    inputMode="email"
                    autoComplete="email"
                    maxLength={254}
                    aria-required="true"
                    value={form.email}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    placeholder="hello@example.com"
                    className={'contact_right_input'}
                    aria-invalid={emailError}
                    aria-describedby={emailError ? 'contact-email-error' : undefined}
                  />
                  {emailError && (
                    <p
                      id="contact-email-error"
                      role="alert"
                      className={'mono_label_block field_error'}
                    >
                      이메일 형식을 확인해주세요.
                    </p>
                  )}
                </div>

                <div>
                  <label className={'mono_label_block'} htmlFor="contact-message">
                    message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    maxLength={2000}
                    aria-required="true"
                    value={form.message}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    placeholder="안녕하세요!"
                    rows={5}
                    className={'contact_right_input'}
                  />
                </div>

                {sendError && (
                  <p className={'field_error'} role="alert">
                    메시지 전송에 실패했습니다. 잠시 후 다시 시도하시거나{' '}
                    <a
                      className="field_error_link"
                      href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
                        `[문의] ${form.name}님의 메시지`,
                      )}&body=${encodeURIComponent(form.message)}`}
                    >
                      {CONTACT_EMAIL}
                    </a>
                    로 직접 보내주세요. 작성한 내용은 메일에 그대로 담깁니다.
                  </p>
                )}

                {!sending && !emailError && missingField && (
                  <p className={'contact_right_hint'} role="status">
                    {missingField} 입력해주세요.
                  </p>
                )}

                <button
                  type="submit"
                  className={'contact_right_btn'}
                  disabled={
                    !form.name ||
                    !form.email ||
                    !form.message ||
                    emailError ||
                    sending
                  }
                >
                  {sending ? '전송 중...' : '보내기'}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
