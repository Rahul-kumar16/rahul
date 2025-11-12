// Optional: small twinkle effect for stars
const body = document.body;
setInterval(() => {
  const star = document.createElement("div");
  star.classList.add("shooting-star");
  star.style.left = Math.random() * window.innerWidth + "px";
  body.appendChild(star);
  setTimeout(() => star.remove(), 2000);
}, 1200);

const style = document.createElement("style");
style.innerHTML = `
  .shooting-star {
    position: fixed;
    top: 0;
    width: 2px;
    height: 80px;
    background: linear-gradient(white, transparent);
    opacity: 0.8;
    transform: rotate(45deg);
    animation: shoot 2s linear;
  }
  @keyframes shoot {
    0% { transform: translate(0, 0) rotate(45deg); opacity: 1; }
    100% { transform: translate(300px, 300px) rotate(45deg); opacity: 0; }
  }
`;
document.head.appendChild(style);
