// PayPal checkout for the shop and the simulation page: shows the product and the amount, then opens paypal.me.
// paypal.me tells the seller who paid and how much, but not what for, so the buyer is asked to name the product in
// PayPal's note. Keys for PayPal orders are sent by hand.
(() => {
  const ACCOUNT = 'paypal.me/Aetherx86';
  const CSS = `
    .pp-checkout { margin: auto; padding: 0; border: 1px solid #30363d; border-radius: 12px; background: #0d1117; color: #e6edf3;
      width: min(460px, calc(100vw - 32px)); font: 14px/1.6 system-ui, sans-serif; }
    .pp-checkout::backdrop { background: rgba(0, 0, 0, 0.75); }
    .pp-checkout > div { padding: 24px; }
    .pp-checkout h3 { margin: 0 0 12px; font-size: 18px; color: #f8fafc; }
    .pp-checkout p { margin: 0 0 12px; color: #a3b0bd; }
    .pp-checkout strong { color: #f8fafc; }
    .pp-checkout .pp-total { display: flex; justify-content: space-between; gap: 16px; padding: 12px 14px;
      border: 1px solid #30363d; border-radius: 8px; color: #f8fafc; }
    .pp-checkout .pp-pay, .pp-checkout .pp-cancel { display: block; box-sizing: border-box; width: 100%;
      padding: 11px 14px; border-radius: 6px; font: inherit; font-weight: 600; text-align: center; cursor: pointer; }
    .pp-checkout .pp-pay { margin-top: 18px; background: #0070ba; border: 1px solid #005ea6; color: #fff;
      text-decoration: none; }
    .pp-checkout .pp-pay:hover { background: #005ea6; }
    .pp-checkout .pp-cancel { margin-top: 8px; background: #21262d; border: 1px solid #30363d; color: #e6edf3; }
    .pp-checkout .pp-pay:focus-visible, .pp-checkout .pp-cancel:focus-visible { outline: 2px solid #58a6ff;
      outline-offset: 2px; }`;
  const HTML = `<div>
    <h3 id="pp-title">Pay with PayPal</h3>
    <p class="pp-total"><span class="pp-name"></span><strong class="pp-amount"></strong></p>
    <p>One-time payment for a perpetual commercial license.</p>
    <p>Please write <strong class="pp-note"></strong> in PayPal's note, so we know what you bought.</p>
    <p>Your license key and download are emailed to your PayPal address after the payment arrives. If you want them
      at once, buy with Gumroad.</p>
    <a class="pp-pay" target="_blank" rel="noopener"></a>
    <button type="button" class="pp-cancel">Cancel</button>
  </div>`;
  let dialog;

  function build() {
    const style = document.createElement('style');
    style.textContent = CSS;
    document.head.append(style);
    dialog = document.createElement('dialog');
    dialog.className = 'pp-checkout';
    dialog.setAttribute('aria-labelledby', 'pp-title');
    dialog.innerHTML = HTML;
    dialog.querySelector('.pp-cancel').addEventListener('click', () => dialog.close());
    // The content fills the dialog, so a click that lands on the dialog itself is a click beside the window.
    dialog.addEventListener('click', (e) => { if (e.target === dialog) dialog.close(); });
    document.body.append(dialog);
  }

  window.openCheckout = (id, name, price) => {
    if (!dialog) build();
    const amount = Number(price).toFixed(2);
    const set = (part, text) => { dialog.querySelector(part).textContent = text; };
    set('.pp-name', name);
    set('.pp-amount', `$${amount} USD`);
    set('.pp-note', id);
    set('.pp-pay', `Pay $${amount} on ${ACCOUNT} \u2192`);
    dialog.querySelector('.pp-pay').href = `https://${ACCOUNT}/${amount}USD`;
    dialog.showModal();
  };
})();
