// Simple interactive effects
document.querySelectorAll('.card').forEach(card => {
  card.addEventListener('mouseover', () => {
    card.style.transform = "scale(1.02)";
  });
  card.addEventListener('mouseout', () => {
    card.style.transform = "scale(1)";
  });
});

// Small popup when clicking contact section
document.querySelector('#contact').addEventListener('click', () => {
  alert("Contact Kanish S at kanish@kprcas.ac.in");
});
