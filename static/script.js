document.addEventListener('DOMContentLoaded', () => {
    // DOM Elements
    const calculateBtn = document.getElementById('calculateBtn');
    const resultSection = document.getElementById('result');
    const manufacturingEl = document.getElementById('manufacturing');
    const transportationEl = document.getElementById('transportation');
    const totalEl = document.getElementById('total');
    const impactBar = document.getElementById('impactBar');
    const impactText = document.getElementById('impactText');

    // Event Listeners
    calculateBtn.addEventListener('click', calculateFootprint);

    // Calculate Carbon Footprint
    async function calculateFootprint() {
        // Get form values
        const productData = {
            weight: parseFloat(document.getElementById('weight').value),
            category: document.getElementById('category').value,
            distance: parseFloat(document.getElementById('distance').value),
            transport_mode: document.getElementById('transport').value
        };

        // Basic validation
        if (!productData.weight || !productData.distance) {
            alert('Please fill in all required fields');
            return;
        }

        try {
            // Show loading state
            calculateBtn.disabled = true;
            calculateBtn.textContent = 'Calculating...';

            // Send data to backend
            const response = await fetch('/api/calculate', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(productData)
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.error || 'Something went wrong');
            }

            // Update UI with results
            displayResults(data);
            
        } catch (error) {
            console.error('Error:', error);
            alert('Error calculating carbon footprint: ' + error.message);
        } finally {
            // Reset button state
            calculateBtn.disabled = false;
            calculateBtn.textContent = 'Calculate Footprint';
        }
    }

    // Display Results
    function displayResults(data) {
        // Update result values
        manufacturingEl.textContent = `${data.manufacturing_emissions} ${data.unit}`;
        transportationEl.textContent = `${data.transport_emissions} ${data.unit}`;
        totalEl.textContent = `${data.total_emissions} ${data.unit}`;

        // Calculate impact level (0-100%)
        const impactLevel = Math.min(Math.max((data.total_emissions / 10) * 100, 0), 100);
        
        // Update impact bar
        impactBar.style.background = `linear-gradient(
            to right, 
            #4CAF50 0%, 
            #FFC107 50%, 
            #F44336 100%
        )`;
        
        // Set the impact level by adjusting the pseudo-element width
        impactBar.style.setProperty('--impact-level', `${impactLevel}%`);
        
        // Add the impact level as a data attribute for the pseudo-element
        impactBar.setAttribute('data-impact', impactLevel);
        
        // Add a small delay to ensure the transition works
        setTimeout(() => {
            impactBar.style.setProperty('--impact-level', `${100 - impactLevel}%`);
        }, 100);

        // Set impact text based on total emissions
        if (data.total_emissions < 1) {
            impactText.textContent = 'Very low impact. This product has a minimal carbon footprint.';
        } else if (data.total_emissions < 5) {
            impactText.textContent = 'Low impact. This product is relatively eco-friendly.';
        } else if (data.total_emissions < 20) {
            impactText.textContent = 'Moderate impact. Consider more sustainable alternatives if available.';
        } else {
            impactText.textContent = 'High impact. This product has a significant carbon footprint. Consider alternatives or reducing consumption.';
        }

        // Show results section
        resultSection.classList.remove('hidden');
        
        // Scroll to results
        resultSection.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }

    // Add CSS for the impact bar animation
    const style = document.createElement('style');
    style.textContent = `
        .impact-bar::after {
            content: '';
            position: absolute;
            top: 0;
            right: 0;
            height: 100%;
            width: var(--impact-level, 100%);
            background-color: white;
            transition: width 1s ease-in-out;
            transform: translateX(0);
        }
        
        .impact-bar[data-impact]::after {
            transform: translateX(0);
            width: var(--impact-level, 100%);
        }
    `;
    document.head.appendChild(style);
});
