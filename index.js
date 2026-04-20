// index.js
const weatherApi = "https://api.weather.gov/alerts/active?area="

// Your code here!

const input = document.getElementById('state-input');
const button = document.getElementById('fetch-alerts');
const display = document.getElementById('alerts-display');
const errorDiv = document.getElementById('error-message');

button.addEventListener('click', async () => {
  const state = input.value.trim().toUpperCase();
  if (!state) return;

  try {
    const response = await fetch(weatherApi + state);
    if (!response.ok) {
      throw new Error('Failed to fetch alerts');
    }
    const data = await response.json();
    display.innerHTML = `<p>${data.title}: ${data.features.length}</p>`;
    data.features.forEach(feature => {
      const p = document.createElement('p');
      p.textContent = feature.properties.headline;
      display.appendChild(p);
    });
    errorDiv.textContent = '';
    errorDiv.classList.add('hidden');
  } catch (error) {
    errorDiv.textContent = error.message;
    errorDiv.classList.remove('hidden');
    display.innerHTML = '';
  }
  input.value = '';
});
  