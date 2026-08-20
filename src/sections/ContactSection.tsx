import React, { useState } from 'react';
import { SectionHeader } from '../components/common/SectionHeader';
import { TerminalWindow } from '../components/ui/TerminalWindow';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { Mail, FileText, Send, ExternalLink, CheckCircle2, Loader2 } from 'lucide-react';

const LinkedinIcon: React.FC<{ className?: string }> = ({ className = "w-4 h-4" }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24">
    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
  </svg>
);

const GithubIcon: React.FC<{ className?: string }> = ({ className = "w-4 h-4" }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24">
    <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
  </svg>
);

export const ContactSection: React.FC = () => {
  const { personal } = PORTFOLIO_DATA;
  const [formState, setFormState] = useState({ name: '', email: '', subject: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (loading) return;
    setErrorMsg(null);

    if (!formState.name || !formState.email || !formState.subject || !formState.message) {
      setErrorMsg('Please fill in all fields.');
      return;
    }

    setLoading(true);

    try {
      const response = await fetch('/api/send', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formState),
      });

      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(data.error || 'Failed to send message. Please try again.');
      }

      setSubmitted(true);
    } catch (err: any) {
      setErrorMsg(err.message || 'An error occurred while sending your message. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="py-20 relative z-10 border-t border-[#14A098]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <SectionHeader
          index="// 07 CONTACT"
          titleLine1="GET IN"
          titleLine2="TOUCH."
          description="I'm always open to discussing new projects, creative ideas or opportunities to be part of your visions."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mt-8">
          
          {/* Left Area: Clean Action Cards Panel (5 Cols) */}
          <div className="lg:col-span-5 bg-[#07161B]/90 border border-[#CB2D6F]/40 rounded-lg p-6 space-y-4 retro-card-glow">
            
            {/* 1. EMAIL Card (Plain Visible Text - Not a mailto redirect) */}
            <div className="flex items-center justify-between p-4 bg-[#081B20] border border-[#14A098]/30 rounded-md">
              <div className="flex items-center gap-3.5">
                <div className="w-10 h-10 rounded bg-[#07161B] border border-[#14A098]/60 flex items-center justify-center text-[#14A098]">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <span className="font-mono-code text-[11px] font-bold text-[#14A098] tracking-widest uppercase block">
                    EMAIL
                  </span>
                  <span className="font-mono-code text-xs sm:text-sm font-semibold text-white mt-0.5 block select-all">
                    {personal.email}
                  </span>
                </div>
              </div>
            </div>

            {/* 2. LINKEDIN Card */}
            <a
              href={personal.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between p-4 bg-[#081B20] border border-[#14A098]/30 hover:border-[#14A098] rounded-md group transition-all cursor-pointer"
            >
              <div className="flex items-center gap-3.5">
                <div className="w-10 h-10 rounded bg-[#07161B] border border-[#14A098]/60 flex items-center justify-center text-[#14A098]">
                  <LinkedinIcon className="w-5 h-5" />
                </div>
                <div>
                  <span className="font-mono-code text-[11px] font-bold text-[#14A098] tracking-widest uppercase block">
                    LINKEDIN
                  </span>
                  <span className="font-display font-bold text-sm text-white group-hover:text-[#14A098] transition-colors mt-0.5 block">
                    Connect With Me
                  </span>
                </div>
              </div>
              <ExternalLink className="w-4 h-4 text-[#668890] group-hover:text-[#14A098] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
            </a>

            {/* 3. GITHUB Card */}
            <a
              href={personal.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between p-4 bg-[#081B20] border border-[#14A098]/30 hover:border-[#14A098] rounded-md group transition-all cursor-pointer"
            >
              <div className="flex items-center gap-3.5">
                <div className="w-10 h-10 rounded bg-[#07161B] border border-[#14A098]/60 flex items-center justify-center text-[#14A098]">
                  <GithubIcon className="w-5 h-5" />
                </div>
                <div>
                  <span className="font-mono-code text-[11px] font-bold text-[#14A098] tracking-widest uppercase block">
                    GITHUB
                  </span>
                  <span className="font-display font-bold text-sm text-white group-hover:text-[#14A098] transition-colors mt-0.5 block">
                    View My Projects
                  </span>
                </div>
              </div>
              <ExternalLink className="w-4 h-4 text-[#668890] group-hover:text-[#14A098] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
            </a>

            {/* 4. RESUME Card */}
            <a
              href={personal.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between p-4 bg-[#081B20] border border-[#14A098]/30 hover:border-[#14A098] rounded-md group transition-all cursor-pointer"
            >
              <div className="flex items-center gap-3.5">
                <div className="w-10 h-10 rounded bg-[#07161B] border border-[#14A098]/60 flex items-center justify-center text-[#14A098]">
                  <FileText className="w-5 h-5" />
                </div>
                <div>
                  <span className="font-mono-code text-[11px] font-bold text-[#14A098] tracking-widest uppercase block">
                    RESUME
                  </span>
                  <span className="font-display font-bold text-sm text-white group-hover:text-[#14A098] transition-colors mt-0.5 block">
                    View My Resume
                  </span>
                </div>
              </div>
              <ExternalLink className="w-4 h-4 text-[#668890] group-hover:text-[#14A098] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
            </a>
          </div>

          {/* Right Area: MESSAGE.CONSOLE Form Terminal (7 Cols) */}
          <div className="lg:col-span-7">
            <TerminalWindow title="MESSAGE.CONSOLE" variant="magenta">
              <div className="space-y-4 font-mono-code">
                
                {submitted ? (
                  <div className="py-8 text-center space-y-3 bg-[#081B20] border border-[#14A098] rounded p-6">
                    <CheckCircle2 className="w-10 h-10 text-[#14A098] mx-auto animate-bounce" />
                    <h4 className="font-display font-bold text-lg text-white">MESSAGE SENT SUCCESSFULLY!</h4>
                    <p className="text-xs text-[#CCCCCC]">
                      Thank you, {formState.name}. I will get back to you shortly.
                    </p>
                    <button
                      onClick={() => { setSubmitted(false); setErrorMsg(null); setFormState({ name: '', email: '', subject: '', message: '' }); }}
                      className="px-4 py-2 bg-[#14A098] text-[#07161B] font-bold text-xs rounded hover:bg-white transition-colors"
                    >
                      Send Another Message
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    {errorMsg && (
                      <div className="p-3 bg-[#501F3A]/60 border border-[#CB2D6F] rounded text-xs text-[#FF85A1] font-mono-code">
                        &gt; ERROR: {errorMsg}
                      </div>
                    )}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[11px] text-[#14A098] uppercase mb-1">YOUR NAME</label>
                        <input
                          type="text"
                          required
                          disabled={loading}
                          value={formState.name}
                          onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                          placeholder="Your name"
                          className="w-full bg-[#040D10] border border-[#14A098]/40 focus:border-[#CB2D6F] rounded px-3 py-2 text-xs text-white placeholder-[#668890] focus:outline-none transition-colors disabled:opacity-50"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] text-[#14A098] uppercase mb-1">YOUR EMAIL</label>
                        <input
                          type="email"
                          required
                          disabled={loading}
                          value={formState.email}
                          onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                          placeholder="Your email"
                          className="w-full bg-[#040D10] border border-[#14A098]/40 focus:border-[#CB2D6F] rounded px-3 py-2 text-xs text-white placeholder-[#668890] focus:outline-none transition-colors disabled:opacity-50"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-[11px] text-[#14A098] uppercase mb-1">SUBJECT</label>
                      <input
                        type="text"
                        required
                        disabled={loading}
                        value={formState.subject}
                        onChange={(e) => setFormState({ ...formState, subject: e.target.value })}
                        placeholder="Subject"
                        className="w-full bg-[#040D10] border border-[#14A098]/40 focus:border-[#CB2D6F] rounded px-3 py-2 text-xs text-white placeholder-[#668890] focus:outline-none transition-colors disabled:opacity-50"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] text-[#14A098] uppercase mb-1">YOUR MESSAGE</label>
                      <textarea
                        required
                        disabled={loading}
                        rows={4}
                        value={formState.message}
                        onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                        placeholder="Type your message here..."
                        className="w-full bg-[#040D10] border border-[#14A098]/40 focus:border-[#CB2D6F] rounded px-3 py-2 text-xs text-white placeholder-[#668890] focus:outline-none transition-colors resize-none disabled:opacity-50"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={loading}
                      className="w-full py-3 bg-[#CB2D6F] hover:bg-[#b0225d] disabled:opacity-50 disabled:cursor-not-allowed text-white font-mono-code font-bold text-xs uppercase tracking-wider rounded border border-[#CB2D6F] shadow-[0_0_15px_rgba(203,45,111,0.4)] hover:shadow-[0_0_25px_rgba(203,45,111,0.7)] transition-all flex items-center justify-center gap-2"
                    >
                      {loading ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" />
                          <span>SENDING...</span>
                        </>
                      ) : (
                        <>
                          <Send className="w-4 h-4" />
                          <span>SEND MESSAGE</span>
                        </>
                      )}
                    </button>
                  </form>
                )}
              </div>
            </TerminalWindow>
          </div>

        </div>

      </div>
    </section>
  );
};
