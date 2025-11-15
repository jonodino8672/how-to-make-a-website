function loadJavaScript()
{
  console.log('Page Loaded');
  fetch("Assets/Text/JavaScript.txt")
    .then((res) => res.text())
    .then((html) => {
      document.body.innerHTML = html;
    })
  .catch((err) => console.error("Error loading page.txt:", err));
}