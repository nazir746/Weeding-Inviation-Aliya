import { useState } from 'react';
import { Phone, MessageCircle, Copy, Check } from 'lucide-react';
import { motion } from 'framer-motion';
import { wedding } from '../weddingConfig';

const ContactSection = () => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async (e) => {
    e.stopPropagation();
    try {
      await navigator.clipboard.writeText(wedding.contactPhone);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      /* ignore */
    }
  };

  return (
    <motion.section
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.35, ease: 'easeOut' }}
      className="mb-10"
    >
      <div
        className="rounded-2xl sm:rounded-3xl p-5 sm:p-7 text-center"
        style={{
          background: 'linear-gradient(145deg, rgba(22,17,6,0.92) 0%, rgba(12,9,3,0.97) 100%)',
          border: '1px solid rgba(212,175,55,0.15)',
          boxShadow: '0 20px 60px rgba(0,0,0,0.55), inset 0 1px 0 rgba(255,255,255,0.035)',
        }}
      >
        <p
          className="text-[9px] uppercase tracking-[0.35em] font-sans mb-2"
          style={{ color: 'rgba(212,175,55,0.65)' }}
        >
          For Inquiries / Contact
        </p>

        <a
          href={wedding.contactPhoneHref}
          className="inline-block font-serif text-2xl sm:text-3xl tracking-wide gold-gradient-text mb-5 hover:opacity-90 transition-opacity"
        >
          {wedding.contactPhone}
        </a>

        <div className="flex flex-wrap items-center justify-center gap-2.5">
          <a
            href={wedding.contactPhoneHref}
            className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-full text-[10px] uppercase tracking-widest font-sans transition-colors border"
            style={{
              background: 'rgba(212,175,55,0.1)',
              borderColor: 'rgba(212,175,55,0.32)',
              color: '#F5E6A3',
            }}
          >
            <Phone size={13} />
            <span>Call</span>
          </a>

          <a
            href={wedding.contactWhatsAppUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-full text-[10px] uppercase tracking-widest font-sans transition-colors border"
            style={{
              background: 'rgba(37,211,102,0.08)',
              borderColor: 'rgba(37,211,102,0.28)',
              color: '#6EE7B7',
            }}
          >
            <MessageCircle size={13} />
            <span>WhatsApp</span>
          </a>

          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2.5 rounded-full text-[10px] uppercase tracking-widest font-sans transition-colors border"
            style={{
              background: copied ? 'rgba(16,185,129,0.12)' : 'rgba(212,175,55,0.05)',
              borderColor: copied ? 'rgba(110,231,183,0.4)' : 'rgba(212,175,55,0.2)',
              color: copied ? '#6EE7B7' : 'rgba(212,175,55,0.78)',
            }}
          >
            {copied ? <Check size={12} /> : <Copy size={12} />}
            <span>{copied ? 'Copied' : 'Copy'}</span>
          </button>
        </div>
      </div>
    </motion.section>
  );
};

export default ContactSection;
