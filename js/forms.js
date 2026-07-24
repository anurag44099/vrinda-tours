/* =============================================
   VRINDA TOURS — Web3Forms submission handler
   Delivers form submissions by email to the address
   registered with your Web3Forms access key
   (set up with anuragsingh44099@gmail.com).

   SETUP (one time):
   1. Go to https://web3forms.com  → enter anuragsingh44099@gmail.com
   2. Copy the Access Key they email you.
   3. Replace YOUR_WEB3FORMS_ACCESS_KEY in the hidden
      "access_key" field on contact.html and booking.html.
   That's it — submissions then land in that inbox.
   ============================================= */

function initVrindaForm(formId, msgId, submitId) {
  const form = document.getElementById(formId);
  const msg = document.getElementById(msgId);
  const btn = document.getElementById(submitId);
  if (!form || !msg || !btn) return;

  const setMsg = (text, type) => {
    msg.className = 'form-message show ' + type;
    msg.textContent = text;
  };

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    msg.className = 'form-message';

    const data = new FormData(form);

    // Basic validation
    const email = (data.get('email') || '').toString().trim();
    const name = (data.get('name') || '').toString().trim();
    if (!name) { setMsg('Please enter your name.', 'error'); return; }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { setMsg('Please enter a valid email address.', 'error'); return; }

    // Not configured yet
    if (data.get('access_key') === 'YOUR_WEB3FORMS_ACCESS_KEY') {
      setMsg('Form is not connected yet. Add your Web3Forms access key (see README_FORM_SETUP.md), then submissions will email anuragsingh44099@gmail.com.', 'error');
      return;
    }

    const original = btn.innerHTML;
    btn.disabled = true;
    btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending…';

    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Accept': 'application/json' },
        body: data,
      });
      const json = await res.json();
      if (json.success) {
        setMsg('Thank you! Your enquiry has been sent — we\'ll reply within a few hours. You can also WhatsApp us for a faster response.', 'success');
        form.reset();
      } else {
        setMsg(json.message || 'Something went wrong. Please try again, or WhatsApp us at +91 83170 43815.', 'error');
      }
    } catch (err) {
      setMsg('Network error — please try again, or WhatsApp us at +91 83170 43815.', 'error');
    } finally {
      btn.disabled = false;
      btn.innerHTML = original;
    }
  });
}
