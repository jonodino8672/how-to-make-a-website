function loadPage() {
  console.log('Page Loaded');

  fetch("Assets/Text/page.txt")
    .then(res => res.text())
    .then(html => {
      document.body.innerHTML = html;

      // re-execute all script tags that were loaded via innerHTML
      document.querySelectorAll("script").forEach(oldScript => {
        const newScript = document.createElement("script");

        if (oldScript.src) {
          // external script
          newScript.src = oldScript.src;
        } else {
          // inline script
          newScript.textContent = oldScript.textContent;
        }

        document.body.appendChild(newScript);
      });
    })
    .catch(err => console.error("Error:", err));
}
