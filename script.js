// Butterflies animation
const container = document.getElementById('butterflies');
for (let i = 0; i < 15; i++) {
  let b = document.createElement('div');
  b.className = 'butterfly';
  b.style.left = Math.random() * window.innerWidth + 'px';
  b.style.top = (Math.random() * window.innerHeight + 200) + 'px';
  b.style.animationDuration = (5 + Math.random() * 5) + 's';
  container.appendChild(b);
}
// Footer year
document.getElementById('year').textContent = new Date().getFullYear();
