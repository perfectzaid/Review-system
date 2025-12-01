const form = document.getElementById('reviewForm');
const reviewsDiv = document.getElementById('reviews');

let reviews = JSON.parse(localStorage.getItem('reviews')) || [];

function showReviews() {
  reviewsDiv.innerHTML = '';
  reviews.forEach(r => {
    const div = document.createElement('div');
    div.className = 'review';
    div.innerHTML = `
      <strong>${r.username} - ${'⭐'.repeat(r.rating)}</strong>
      <span>${r.time}</span>
      <p>${r.comment}</p>
    `;
    reviewsDiv.appendChild(div);
  });
}

showReviews();

form.addEventListener('submit', function(e) {
  e.preventDefault();

  const username = document.getElementById('username').value;
  const comment = document.getElementById('comment').value;
  const rating = document.getElementById('rating').value;

  const review = {
    username,
    comment,
    rating,
    time: new Date().toLocaleString()
  };

  reviews.push(review);
  localStorage.setItem('reviews', JSON.stringify(reviews));
  showReviews();

  form.reset();
});
