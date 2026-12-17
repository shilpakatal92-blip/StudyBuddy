// Select the signup form
const form = document.getElementById("signupForm");

// Listen for form submission
form.addEventListener("submit", function(event) {

    // Prevent page refresh
    event.preventDefault();

    // Get user details
    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;

    // Display success message
    document.getElementById("message").textContent =
        "Thank you, " + name + "! You have joined our waitlist.";

    // Clear the form
    form.reset();
    document.getElementById('planner').style.display = 'block';
  document.getElementById('planner').scrollIntoView();  
});
document.getElementById('planBtn').addEventListener('click', function() {
  const topicsText = document.getElementById('topics').value.trim();
  const examDate = document.getElementById('examDate').value;
  const hours = document.getElementById('hours').value;
  const result = document.getElementById('planResult');

  if (!topicsText || !examDate) {
    result.innerHTML = '<p style="color:red;">Please enter both topics and exam date.</p>';
    return;
  }

  const topics = topicsText.split('\n').filter(t => t.trim() !== '');
  const today = new Date();
  const exam = new Date(examDate);
  const daysLeft = Math.ceil((exam - today) / (1000 * 60 * 60 * 24));

  if (daysLeft <= 0) {
    result.innerHTML = '<p style="color:red;">Please choose an exam date after today.</p>';
    return;
  }

  const perDay = Math.ceil(topics.length / daysLeft);
  let html = '<h3>Your Study Plan</h3><p>You have <b>' + daysLeft + ' days</b> left. Study <b>' + hours + ' hours</b> daily.</p>';

  for (let day = 0; day < daysLeft; day++) {
    const dayTopics = topics.slice(day * perDay, (day + 1) * perDay);
    if (dayTopics.length === 0) {
      html += '<p><input type="checkbox" onclick="this.parentElement.style.opacity = this.checked ? 0.5 : 1"> <b>Day ' + (day + 1) + ':</b> Revision day</p>';
    } else {
      html += '<p><b>Day ' + (day + 1) + ':</b> ' + dayTopics.join(', ') + '</p>'; <input type="checkbox" onclick="this.parentElement.style.opacity = this.checked ? 0.5 : 1"> 
    }
  }

  result.innerHTML = html;
});