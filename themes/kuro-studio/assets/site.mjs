const CONTACT_SELECTOR = 'form.builder-contact-form';

function ensureStatusNode(form) {
  let status = form.querySelector('.kuro-form-status');
  if (!status) {
    status = document.createElement('div');
    status.className = 'kuro-form-status';
    status.setAttribute('role', 'status');
    status.setAttribute('aria-live', 'polite');
    form.appendChild(status);
  }
  return status;
}

function initContactForms() {
  const forms = document.querySelectorAll(CONTACT_SELECTOR);
  if (!forms.length) return;

  const params = new URLSearchParams(window.location.search);
  const sentFlag = params.get('contact') === 'sent';

  forms.forEach((form) => {
    if (sentFlag) {
      const status = ensureStatusNode(form);
      status.classList.remove('is-error');
      status.textContent = 'Thank you. Your project brief has been received by our studio partners.';
    }

    form.addEventListener('submit', async (event) => {
      const action = form.getAttribute('action');
      if (!action) return;
      event.preventDefault();

      const submitBtn = form.querySelector('button[type="submit"], input[type="submit"]');
      const originalLabel = submitBtn ? submitBtn.textContent : '';
      if (submitBtn) {
        submitBtn.disabled = true;
        if ('textContent' in submitBtn && originalLabel) {
          submitBtn.textContent = 'Sending Brief...';
        }
      }

      const status = ensureStatusNode(form);
      status.classList.remove('is-error');
      status.textContent = 'Submitting your project brief...';

      try {
        const body = new URLSearchParams(new FormData(form));
        const response = await fetch(action, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/x-www-form-urlencoded;charset=UTF-8'
          },
          body
        });

        if (response.ok) {
          form.reset();
          status.textContent = 'Project brief sent. A partner will respond within two business days.';
        } else {
          status.classList.add('is-error');
          status.textContent = 'Please check all required fields and submit your brief again.';
        }
      } catch (_err) {
        status.classList.add('is-error');
        status.textContent = 'Network interruption while sending your brief. Please try again.';
      } finally {
        if (submitBtn) {
          submitBtn.disabled = false;
          if ('textContent' in submitBtn && originalLabel) {
            submitBtn.textContent = originalLabel;
          }
        }
      }
    });
  });
}

function initSkipFocus() {
  const skip = document.querySelector('.kuro-skip');
  const main = document.getElementById('main-content');
  if (!skip || !main) return;

  skip.addEventListener('click', () => {
    if (!main.hasAttribute('tabindex')) {
      main.setAttribute('tabindex', '-1');
    }
  });
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => {
    initContactForms();
    initSkipFocus();
  });
} else {
  initContactForms();
  initSkipFocus();
}
