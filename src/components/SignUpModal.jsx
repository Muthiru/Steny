import { useState, useEffect } from 'react';
import PropTypes from 'prop-types';
import { ArrowLeftIcon, ArrowRightIcon, CheckIcon, Cross2Icon } from '@radix-ui/react-icons';

const SignUpModal = ({ tier, onClose }) => {
    const [form, setForm] = useState({
        name: '',
        phone: '',
        email: '',
        projectType: 'renovation',
        location: '',
        message: '',
    });
    const [submitted, setSubmitted] = useState(false);

    useEffect(() => {
        const onKey = (e) => { if (e.key === 'Escape') onClose(); };
        globalThis.addEventListener('keydown', onKey);
        return () => globalThis.removeEventListener('keydown', onKey);
    }, [onClose]);

    useEffect(() => {
        document.body.style.overflow = 'hidden';
        return () => { document.body.style.overflow = ''; };
    }, []);

    const handleChange = (e) => {
        setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const message = [
            `*New Steny Inquiry — ${tier.tier}*`,
            `Name: ${form.name}`,
            `Phone: ${form.phone}`,
            `Email: ${form.email || 'Not provided'}`,
            `Project Type: ${form.projectType}`,
            `Project Location: ${form.location || 'Not provided'}`,
            form.message ? `Message: ${form.message}` : null,
            'Service: Phased Build Management',
            
        ].filter(Boolean).join('\n');
        const url = `https://wa.me/254140354543?text=${encodeURIComponent(message)}`;
        window.open(url, '_blank', 'noopener,noreferrer');
        setSubmitted(true);
    };

    const fieldClass = 'w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-gray-900 outline-none focus:border-slate-500';

    return (
        <div className="fixed inset-0 z-100" style={{ background: 'rgba(12,16,20,0.72)', backdropFilter: 'blur(8px)' }}>
            <button type="button" onClick={onClose} aria-label="Close sign-up form" className="absolute inset-0 h-full w-full" />
            <div className="relative z-10 flex min-h-full items-start justify-center overflow-y-auto p-4 sm:items-center sm:p-6">
                <div className="flex w-full max-w-2xl max-h-[calc(100dvh-2rem)] flex-col overflow-hidden rounded-3xl border border-white/20 bg-slate-50 shadow-2xl sm:max-h-[calc(100dvh-3rem)]">
                    <div className="shrink-0 bg-slate-900 px-5 py-5 text-white sm:px-7">
                        <div className="flex items-start justify-between gap-4">
                            <div className="flex items-start gap-3">
                                <button
                                    type="button"
                                    onClick={onClose}
                                    className="mt-0.5 inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-white/80 hover:text-white"
                                    aria-label="Back"
                                >
                                    <ArrowLeftIcon width={18} height={18} />
                                </button>
                                <div>
                                    <p className="text-xs font-semibold text-gray-300">{tier.tier}</p>
                                    <p className="font-display mt-2 text-3xl leading-none sm:text-4xl">Project Assessment</p>
                                    <p className="mt-2 text-xs text-gray-300">Tell us about your project and we&apos;ll follow up.</p>
                                </div>
                            </div>
                            <button type="button" onClick={onClose} className="text-white/70 hover:text-white" aria-label="Close">
                                <Cross2Icon width={20} height={20} />
                            </button>
                        </div>
                    </div>

                    <div className="flex-1 overflow-y-auto px-5 py-6 [-webkit-overflow-scrolling:touch] sm:px-7">
                    {submitted ? (
                        <div className="text-center py-8">
                            <div className="mx-auto h-14 w-14 rounded-full bg-slate-900 text-gray-300 grid place-items-center">
                                <CheckIcon width={24} height={24} />
                            </div>
                            <h3 className="mt-4 text-2xl font-display  text-gray-900">Redirected to WhatsApp</h3>
                            <p className="mt-3 text-sm text-gray-600 leading-relaxed max-w-md mx-auto">
                                Send the pre-filled message to launch your assessment. The Steny team will follow up shortly.
                            </p>
                            <button type="button" onClick={onClose} className="site-btn site-btn-primary mt-6">Done</button>
                        </div>
                    ) : (
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div className="grid sm:grid-cols-2 gap-4">
                                <div>
                                    <label className="mb-1.5 block text-xs font-semibold  tracking-wide text-gray-600" htmlFor="name">Full Name *</label>
                                    <input id="name" name="name" type="text" required value={form.name} onChange={handleChange} className={fieldClass} />
                                </div>
                                <div>
                                    <label className="mb-1.5 block text-xs font-semibold  tracking-wide text-gray-600" htmlFor="phone">Phone *</label>
                                    <input id="phone" name="phone" type="tel" required value={form.phone} onChange={handleChange} className={fieldClass} />
                                </div>
                            </div>

                            <div className="grid sm:grid-cols-2 gap-4">
                                <div>
                                    <label className="mb-1.5 block text-xs font-semibold  tracking-wide text-gray-600" htmlFor="email">Email</label>
                                    <input id="email" name="email" type="email" value={form.email} onChange={handleChange} className={fieldClass} />
                                </div>
                                <div>
                                    <label className="mb-1.5 block text-xs font-semibold  tracking-wide text-gray-600" htmlFor="projectType">Project Type *</label>
                                    <select id="projectType" name="projectType" required value={form.projectType} onChange={handleChange} className={fieldClass}>
                                        <option value="renovation">Renovation</option>
                                        <option value="new-build">New Build</option>
                                        <option value="permits">Permit Approvals</option>
                                        <option value="finishing">Finishing Works</option>
                                        <option value="interior design">Interior Design</option>
                                    </select>
                                </div>
                            </div>

                            <div>
                                <label className="mb-1.5 block text-xs font-semibold  tracking-wide text-gray-600" htmlFor="location">Project Location</label>
                                <input id="location" name="location" type="text" value={form.location} onChange={handleChange} className={fieldClass} />
                            </div>

                            <div>
                                <label className="mb-1.5 block text-xs font-semibold  tracking-wide text-gray-600" htmlFor="message">Message</label>
                                <textarea
                                    id="message"
                                    name="message"
                                    rows={4}
                                    value={form.message}
                                    onChange={handleChange}
                                    className={`${fieldClass} min-h-27.5 resize-y`}
                                    placeholder="Tell us anything important about your project..."
                                />
                            </div>

                            <button type="submit" className="site-btn w-full signup-submit">
                                Submit via WhatsApp <ArrowRightIcon width={14} height={14} />
                            </button>
                        </form>
                    )}
                </div>
                </div>
            </div>
        </div>
    );
};

SignUpModal.propTypes = {
    tier: PropTypes.shape({
        tier: PropTypes.string.isRequired,
        monthly: PropTypes.string,
    }).isRequired,
    onClose: PropTypes.func.isRequired,
};

export default SignUpModal;
