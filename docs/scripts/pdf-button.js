document.addEventListener("DOMContentLoaded", function () {
  const isLesson = window.location.pathname.includes("/lessons/");
  if (!isLesson) return;

  document.body.classList.add("is-lesson-page");

  const btn = document.createElement("a");
  btn.href = "#";
  btn.className = "pdf-lesson-btn";
  btn.innerHTML = `
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8"
         stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M3 11v2h10v-2M8 2v8M5 7l3 3 3-3"/>
    </svg>
    Save as PDF
    <span class="pdf-tooltip">Save this lesson as a PDF</span>
  `;

  btn.addEventListener("click", function (e) {
    e.preventDefault();
    window.print();
  });

  document.body.appendChild(btn);
});