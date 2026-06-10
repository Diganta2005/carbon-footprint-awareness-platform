# Testing

This project includes automated tests for the carbon footprint calculation logic.

## Run Tests

```bash
npm test
```

The tests verify:

- Transport, energy, diet, and waste emission calculations
- Total monthly carbon footprint calculation
- Low, moderate, and high impact rating boundaries
- Personalized recommendation selection

## Manual QA Checklist

- Open `index.html` in a browser.
- Move each calculator slider and confirm the total updates immediately.
- Change the diet dropdown and confirm the recommendation can change.
- Use keyboard tab navigation to reach links, inputs, dropdowns, and checklist items.
- Check the page on mobile and desktop screen sizes.
