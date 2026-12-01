(() => {
  const form = document.querySelector('#candidate-intake-form');
  if (!form) return;

  const status = document.querySelector('#intake-status');
  const success = document.querySelector('#intake-success');
  const submitButton = form.querySelector('button[type="submit"]');
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  const allowedExtensions = new Set(['pdf', 'doc', 'docx']);
  const fileName = document.querySelector('#resume-file-name');
  const originalButtonLabel = submitButton.innerHTML;

  form.elements.attachment.addEventListener('change', () => {
    const selectedFile = form.elements.attachment.files[0];
    fileName.textContent = selectedFile ? selectedFile.name : 'No file selected';
  });

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    status.textContent = '';

    if (!form.reportValidity()) return;

    const email = form.elements.email.value.trim();
    if (!emailPattern.test(email)) {
      form.elements.email.setCustomValidity('Enter a valid email address.');
      form.elements.email.reportValidity();
      form.elements.email.setCustomValidity('');
      return;
    }

    const resume = form.elements.attachment.files[0];
    const extension = resume?.name.split('.').pop().toLowerCase();
    if (!resume || !allowedExtensions.has(extension)) {
      form.elements.attachment.setCustomValidity('Upload a PDF, DOC, or DOCX file.');
      form.elements.attachment.reportValidity();
      form.elements.attachment.setCustomValidity('');
      return;
    }
    if (resume.size > 10 * 1024 * 1024) {
      form.elements.attachment.setCustomValidity('Your file must be 10 MB or smaller.');
      form.elements.attachment.reportValidity();
      form.elements.attachment.setCustomValidity('');
      return;
    }

    submitButton.disabled = true;
    submitButton.textContent = 'Submitting...';
    status.textContent = 'Uploading your CV securely…';
    try {
      const ajaxEndpoint = form.action.replace('https://formsubmit.co/', 'https://formsubmit.co/ajax/');
      const response = await fetch(ajaxEndpoint, {
        method: 'POST',
        body: new FormData(form),
        headers: { Accept: 'application/json' }
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok) {
        const detail = Array.isArray(result.errors) ? result.errors.map((item) => item.message).join(' ') : '';
        throw new Error(detail || 'We could not submit your details. Please check the form and try again.');
      }
      form.hidden = true;
      success.hidden = false;
      success.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    } catch (error) {
      status.textContent = error.message || 'The form service could not be reached. Please try again.';
    } finally {
      submitButton.disabled = false;
      submitButton.innerHTML = originalButtonLabel;
    }
  });
})();
