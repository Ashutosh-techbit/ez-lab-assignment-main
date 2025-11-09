import React, { useState } from 'react';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' });
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [responseData, setResponseData] = useState(null); // debug: show what backend returned
  const [successMessage, setSuccessMessage] = useState('');

  // Reset the form and return to the input view
  const handleReset = () => {
    setForm({ name: '', email: '', phone: '', message: '' });
    setErrors({});
    setError('');
  setSuccessMessage('');
    // Smooth scroll back and focus the name field on next paint
    setTimeout(() => {
      document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      const nameInput = document.querySelector('input[name="name"]');
      if (nameInput) nameInput.focus();
    }, 0);
  };

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = 'Name is required';
    if (!form.email.trim()) e.email = 'Email is required';
    else {
      const re = /^(([^<>()[\]\\.,;:\s@\"]+(\.[^<>()[\]\\.,;:\s@\"]+)*)|(\".+\"))@(([^<>()[\]\\.,;:\s@\"]+\.)+[^<>()[\]\\.,;:\s@\"]{2,})$/i;
      if (!re.test(form.email)) e.email = 'Enter a valid email address';
    }
    if (!form.phone.trim()) e.phone = 'Phone is required';
    else if (!/^\+?[0-9\-()\s]{7,15}$/.test(form.phone.trim())) e.phone = 'Enter a valid phone number';
    if (!form.message.trim()) e.message = 'Message is required';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleChange = (e) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!validate()) return;

    setIsLoading(true);
    try {
      const res = await fetch('https://vernanbackend.ezlab.in/api/contact-us/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify(form),
      });

      // Requirement: success only when API returns HTTP 200
      if (res.status === 200) {
        // Try to read any response JSON for debugging/confirmation
        try {
          const data = await res.json();
          setResponseData(data);
          const msg = (data && data.message) || 'Contact request submitted and email sent successfully';
          setSuccessMessage(msg);
          setError('');
          console.log('Contact form success:', { status: res.status, data });
        } catch (e) {
          const msg = 'Contact request submitted and email sent successfully';
          setSuccessMessage(msg);
          setError('');
          console.log('Contact form success (no JSON body). Status:', res.status);
        }
  // keep the form visible and show inline success banner
      } else {
        let msg = 'Submission failed — please try again.';
        try {
          const data = await res.json();
          if (data && data.message) msg = data.message;
        } catch (err) {
          // ignore
        }
        console.warn('Contact form error:', { status: res.status });
        setError(msg);
      }
    } catch (err) {
      setError('Network error — please check your connection and try again.');
      console.error('Contact form network error:', err);
    } finally {
      setIsLoading(false);
    }
  };


  return (
    <section id="contact" className="max-w-7xl mx-auto my-20 px-6">
      <div className="grid md:grid-cols-2 gap-8 items-start">
        {/* Left: Intro copy */}
        <div className="pt-12 md:pt-6 pr-6">
          <h3 className="text-3xl md:text-4xl font-serif text-gray-800 mb-6">Join the Story</h3>
          <p className="text-gray-700 mb-6">Whether you have an idea, a question, or simply want to explore how V can work together, V's just a message away.</p>
          <p className="text-gray-700 mb-2">Let's catch up over coffee.</p>
          <p className="text-gray-700">Great stories always begin with a good conversation.</p>
        </div>

        {/* Right: Compact form */}
        <div className="pt-6 md:pt-0">
          <div className="max-w-md mx-auto">
            <p className="text-lg text-gray-800 mb-1">Ready to bring your vision to life? Let's talk.</p>

            {(successMessage || (error && /Contact request submitted/i.test(error))) && (
              <div className="mb-4 p-3 bg-green-50 text-green-800 rounded">{successMessage || error}</div>
            )}
            {error && !/Contact request submitted/i.test(error) && (
              <div className="mb-4 p-3 bg-red-50 text-red-700 rounded">{error}</div>
            )}

            <form onSubmit={handleSubmit} className="space-y-3 bg-transparent">
              <input
                name="name"
                value={form.name}
                onChange={handleChange}
                className={`w-full px-3 py-2 rounded-sm border bg-white text-sm ${errors.name ? 'border-red-400' : 'border-gray-200'}`}
                placeholder="Your name*"
              />

              <input
                name="email"
                type="email"
                value={form.email}
                onChange={handleChange}
                className={`w-full px-3 py-2 rounded-sm border bg-white text-sm ${errors.email ? 'border-red-400' : 'border-gray-200'}`}
                placeholder="Your email*"
              />

              <input
                name="phone"
                type="tel"
                value={form.phone}
                onChange={handleChange}
                className={`w-full px-3 py-2 rounded-sm border bg-white text-sm ${errors.phone ? 'border-red-400' : 'border-gray-200'}`}
                placeholder="Phone"
              />

              <textarea
                name="message"
                value={form.message}
                onChange={handleChange}
                rows={4}
                className={`w-full px-3 py-2 rounded-sm border bg-white text-sm ${errors.message ? 'border-red-400' : 'border-gray-200'}`}
                placeholder="Your message*"
              />

              <div className="flex justify-center">
                <button
                  type="submit"
                  disabled={isLoading}
                  className={`px-6 py-2 rounded-full text-white text-sm font-medium shadow-md focus:outline-none ${isLoading ? 'bg-orange-300 cursor-not-allowed' : 'bg-orange-500 hover:bg-orange-600'}`}
                >
                  {isLoading ? 'Sending...' : 'Submit'}
                </button>
              </div>
            </form>

            {/* Centered contact info like screenshot */}
            {/* <div className="mt-8 text-center text-sm text-orange-600 font-medium">
              <span>vernita@varnanfilms.co.in</span>
              <span className="mx-4">|</span>
              <span>+91 98736 84567</span>
            </div> */}
          </div>
        </div>
      </div>
    </section>
  );
}
