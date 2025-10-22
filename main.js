document.getElementById('processData').addEventListener('click', async () => {
    try {
        const response = await fetch('result.json');
        if (!response.ok) throw new Error('Network response was not ok');
        
        const data = await response.json();
        document.getElementById('result').textContent = JSON.stringify(data, null, 2);
    } catch (error) {
        console.error('Error fetching result:', error);
        document.getElementById('result').textContent = 'Error fetching result.';
    }
});

# .github/workflows/ci.yml
name: CI

on:
  push:
    branches:
      - main

jobs:
  lint:
    runs-on: ubuntu-latest
    steps:
      - name: Checkout code
        uses: actions/checkout@v2

      - name: Set up Python
        uses: actions/setup-python@v2
        with:
          python-version: '3.11'

      - name: Install dependencies
        run: |
          pip install pandas
          pip install ruff

      - name: Run ruff
        run: ruff .

      - name: Execute script
        run: python execute.py > result.json

      - name: Deploy to GitHub Pages
        uses: peaceiris/actions-gh-pages@v3
        with:
          github_token: ${{ secrets.GITHUB_TOKEN }}
          publish_dir: ./result.json

### Summary of Implementation
1. **Python Script (`execute.py`)**: Processes data from `data.csv` and outputs results to `result.json`.
2. **CSV File (`data.csv`)**: Contains sample data that would be converted from `data.xlsx`.
3. **HTML File (`index.html`)**: Provides a user interface with a button to fetch and display results.
4. **CSS File (`styles.css`)**: Styles the application using Bootstrap for responsiveness.
5. **JavaScript File (`main.js`)**: Handles the button click event to fetch and display the JSON result.
6. **GitHub Actions Workflow (`ci.yml`)**: Automates linting, execution of the Python script, and deployment of results to GitHub Pages.

### Notes
- Ensure that the `data.csv` file matches the content of `data.xlsx` as specified.
- The `result.json` file is generated during the CI process and is not committed to the repository.
- The application is responsive and accessible, following best practices for web development.