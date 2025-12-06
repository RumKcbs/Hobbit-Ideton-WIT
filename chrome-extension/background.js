// Background script for WIT Carbon Footprint Calculator

// Listen for messages from the popup
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === 'calculateFootprint') {
    calculateFootprint(request.data)
      .then(result => sendResponse({ success: true, data: result }))
      .catch(error => sendResponse({ success: false, error: error.message }));
    return true; // Required to use sendResponse asynchronously
  }
});

async function calculateFootprint(data) {
  try {
    const response = await fetch('http://localhost:5000/api/calculate', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data)
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error || 'Failed to calculate footprint');
    }

    return await response.json();
  } catch (error) {
    console.error('Error in calculateFootprint:', error);
    throw error;
  }
}
