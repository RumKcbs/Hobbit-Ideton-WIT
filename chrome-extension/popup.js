document.addEventListener('DOMContentLoaded', function() {
  const calculateBtn = document.getElementById('calculate');
  const resultDiv = document.getElementById('result');

  calculateBtn.addEventListener('click', async () => {
    const weight = document.getElementById('weight').value;
    const category = document.getElementById('category').value;
    const distance = document.getElementById('distance').value;
    const transport = document.getElementById('transport').value;

    // Validate inputs
    if (!weight || !distance) {
      showResult('Please fill in all required fields', false);
      return;
    }

    try {
      // Send data to background script
      const response = await chrome.runtime.sendMessage({
        action: 'calculateFootprint',
        data: {
          weight: parseFloat(weight),
          category: category,
          distance: parseFloat(distance),
          transport_mode: transport
        }
      });

      if (response.success) {
        const result = response.data;
        const resultText = `
          <h3>Carbon Footprint Results:</h3>
          <p>Manufacturing: ${result.manufacturing_emissions} kg CO2e</p>
          <p>Transport: ${result.transport_emissions} kg CO2e</p>
          <p><strong>Total: ${result.total_emissions} kg CO2e</strong></p>
        `;
        showResult(resultText, true);
      } else {
        showResult('Error calculating footprint: ' + (response.error || 'Unknown error'), false);
      }
    } catch (error) {
      showResult('Error: Could not connect to the server. Make sure the WIT server is running.', false);
      console.error('Error:', error);
    }
  });

  function showResult(message, isSuccess) {
    resultDiv.innerHTML = message;
    resultDiv.className = isSuccess ? 'success' : 'error';
    resultDiv.style.display = 'block';
  }
});
