// JS for navbar active link and responsiveness
const links = document.querySelectorAll('.navbar a');
links.forEach(link => {
    if (window.location.pathname.includes(link.getAttribute('href').replace('#','').replace('.html',''))) {
        link.style.color = '#6dd5ed';
    }
});

// --- Professional Skills Section ---
document.addEventListener("DOMContentLoaded", function() {
  document.querySelectorAll('.skill-circle').forEach(function(circle) {
    var percent = parseInt(circle.getAttribute('data-percent')) || 0;
    var color = circle.getAttribute('data-color') || '#00e6b8';
    var size = circle.offsetWidth;
    var radius = (size/2) - 12;
    var circumference = 2 * Math.PI * radius;
    var svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("width", size);
    svg.setAttribute("height", size);
    var bg = document.createElementNS("http://www.w3.org/2000/svg", "circle");
    bg.setAttribute("cx", size/2);
    bg.setAttribute("cy", size/2);
    bg.setAttribute("r", radius);
    bg.setAttribute("stroke", "#222");
    bg.setAttribute("stroke-width", "8");
    bg.setAttribute("fill", "none");
    svg.appendChild(bg);
    var progress = document.createElementNS("http://www.w3.org/2000/svg", "circle");
    progress.setAttribute("cx", size/2);
    progress.setAttribute("cy", size/2);
    progress.setAttribute("r", radius);
    progress.setAttribute("stroke", color);
    progress.setAttribute("stroke-width", "8");
    progress.setAttribute("fill", "none");
    progress.setAttribute("stroke-dasharray", circumference);
    progress.setAttribute("stroke-dashoffset", circumference);
    progress.setAttribute("class", "progress");
    svg.appendChild(progress);
    circle.insertBefore(svg, circle.firstChild);
    setTimeout(function() {
      var offset = circumference * (1 - percent/100);
      progress.style.strokeDashoffset = offset;
      progress.style.setProperty('--circle-color', color);
    }, 300);
  });
});
// --- End Professional Skills Section ---