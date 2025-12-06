# WIT - Carbon Footprint Calculator

WIT is a web application that calculates the carbon footprint of e-commerce products. This project was developed as part of a Vibe Coding process and serves as a prototype to demonstrate core functionality.

## Features

- Calculate carbon footprint for various product categories
- Consider manufacturing and transportation emissions
- Visual representation of environmental impact
- Responsive design that works on all devices
- Simple and intuitive user interface

## Getting Started

### Prerequisites

- Python 3.7+
- pip (Python package manager)

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/yourusername/wit-carbon-calculator.git
   cd wit-carbon-calculator
   ```

2. Install the required Python packages:
   ```bash
   pip install -r requirements.txt
   ```

### Running the Application

1. Start the Flask server:
   ```bash
   python app.py
   ```

2. Open your web browser and navigate to:
   ```
   http://localhost:5000
   ```

## How It Works

1. Enter product details including name, category, weight, and basic shipping information.
2. Click the "Calculate" button to view estimated carbon emissions.
3. Results will show emissions from production and transportation with a simple visualization.

## Technologies Used

- Backend: Python Flask
- Frontend: HTML5, CSS3, JavaScript (Vanilla JS)
- Styling: Custom CSS with responsive design

## Project Structure

```
WIT/
├── app.py                # Flask application
├── requirements.txt      # Python dependencies
├── static/               # Static files
│   ├── index.html        # Main HTML file
│   ├── styles.css        # Styling
│   └── script.js         # Frontend logic
└── README.md             # This file
```

## Inspiration

WIT was inspired by the growing need for environmental awareness in the e-commerce sector. We noticed a significant gap in consumer awareness about the carbon footprint of online shopping. Our goal was to create a tool that makes this invisible impact visible and helps consumers make more sustainable shopping decisions.

## How We Built It

WIT was developed using basic web technologies:
- **Backend**: Built with Python and Flask
- **Frontend**: Developed with HTML5, CSS3, and Vanilla JavaScript
- **Data**: Utilizes simplified carbon emission factors
- **Development Process**: Rapidly prototyped during the Vibe Coding process

## Challenges We Faced

- **Data Accuracy**: Limited access to comprehensive emission data
- **Scope Limitations**: More detailed models needed for real-world scenarios
- **Time Constraints**: Developed within the limited timeframe of the Vibe Coding process

## Our Achievements

- Created an intuitive, user-friendly interface for a complex topic
- Developed a calculation engine that provides basic accurate estimates
- Built a responsive design that works across all devices
- Integrated environmental data into a practical tool

## What We Learned

- The importance of presenting complex environmental concepts through a simple interface
- Balancing usability and accuracy in sustainability tools
- The challenges of standardizing calculations across different product categories
- The value of user feedback in product improvement

## Next Steps

While this project started as a Vibe Coding exercise, the following steps could be taken in the future:

1. **Enhance Data Models**: Implement more detailed emission factors and life cycle analysis
2. **User Accounts**: Create a system for users to track their carbon footprint over time
3. **Product Comparison**: Add feature to compare environmental impacts of different products
4. **Multilingual Support**: Add support for multiple languages to reach a wider audience

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Acknowledgments

- For carbon emission factors based on industry research
- Inspired by the need for more transparent environmental impact data in e-commerce
