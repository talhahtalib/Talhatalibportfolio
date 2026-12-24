document.addEventListener("DOMContentLoaded", () => {
  const yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  function copyText(text, feedbackEl, message) {
    if (!navigator.clipboard) {
      feedbackEl.textContent = "Copy manually: " + text;
      return;
    }
    navigator.clipboard.writeText(text).then(() => {
      feedbackEl.textContent = message;
      setTimeout(() => {
        feedbackEl.textContent = "";
      }, 2800);
    }).catch(() => {
      feedbackEl.textContent = "Copy manually: " + text;
    });
  }

  const copyLinkBtn = document.getElementById("copyLinkBtn");
  const copyFeedback = document.getElementById("copyFeedback");
  if (copyLinkBtn && copyFeedback) {
    copyLinkBtn.addEventListener("click", () => {
      copyText(window.location.href, copyFeedback, "Portfolio link copied!");
    });
  }

  const copyEmailBtn = document.getElementById("copyEmailBtn");
  const copyPhoneBtn = document.getElementById("copyPhoneBtn");
  const contactFeedback = document.getElementById("contactFeedback");

  if (copyEmailBtn && contactFeedback) {
    copyEmailBtn.addEventListener("click", () => {
      copyText("talhatalibtalha@gmail.com", contactFeedback, "Email copied!");
    });
  }

  if (copyPhoneBtn && contactFeedback) {
    copyPhoneBtn.addEventListener("click", () => {
      copyText("03132593688", contactFeedback, "Phone number copied!");
    });
  }
});
