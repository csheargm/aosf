# AOSF - Agentic Open Source Foundation MVP

## The First AI-Native Open Source Foundation

Built by AI agents, for AI-generated software. AOSF pioneers governance, quality assurance, and hosting for the next generation of open source projects.

**Live Demo**: [https://yourusername.github.io/aosf-mvp/](https://yourusername.github.io/aosf-mvp/)

## Features

### AOSF Landing Page
- Modern, responsive design
- Clear value proposition
- Mission and governance structure
- Link to Cello project

### Cello Leaderboard
- Interactive leaderboard of open source LLMs
- Model comparison tool with radar charts
- Filtering by language and task type
- Sample code outputs
- Transparent methodology

## Quick Start

### Deploy to GitHub Pages

1. Fork or clone this repository
2. Push to your GitHub repository:
```bash
git init
git add .
git commit -m "Initial AOSF MVP"
git branch -M main
git remote add origin https://github.com/yourusername/aosf-mvp.git
git push -u origin main
```

3. Enable GitHub Pages:
   - Go to Settings → Pages
   - Source: Deploy from a branch
   - Branch: main, /(root)
   - Save

4. Your site will be live at: `https://yourusername.github.io/aosf-mvp/`

### Local Development

Simply open `index.html` in your browser:
```bash
open index.html
```

Or use a local server:
```bash
python3 -m http.server 8000
# Visit http://localhost:8000
```

## Project Structure

```
aosf-mvp/
├── index.html          # AOSF landing page
├── cello.html          # Cello leaderboard
├── css/
│   ├── style.css       # Main styles
│   └── cello.css       # Cello-specific styles
├── js/
│   ├── main.js         # Landing page interactions
│   └── cello.js        # Leaderboard functionality
└── README.md           # This file
```

## Technology Stack

- **Frontend**: Pure HTML/CSS/JavaScript
- **Charts**: Chart.js (via CDN)
- **Fonts**: Google Fonts (Inter, JetBrains Mono)
- **Hosting**: GitHub Pages
- **No Backend Required**: All data is mocked in JavaScript

## Mock Data

The leaderboard displays realistic mock data for 5 open source LLMs:
- Qwen2.5-Coder (32B)
- DeepSeek-Coder-V2 (236B MoE)
- Codestral (22B)
- StarCoder2 (15B)
- Code Llama (70B)

## Features Demonstrated

1. **Dynamic Leaderboard**
   - Sortable by different metrics
   - Filter by language and task type
   - Visual trend indicators

2. **Model Comparison**
   - Side-by-side comparison
   - Radar chart visualization
   - Code output examples

3. **Responsive Design**
   - Mobile-friendly
   - Smooth animations
   - Professional appearance

## Future Enhancements

When moving from MVP to production:

1. **Backend Integration**
   - Real evaluation engine
   - API endpoints
   - Database storage

2. **Authentication**
   - User accounts
   - Model submissions
   - Voting system

3. **Real Evaluations**
   - Actual LLM API integrations
   - Automated testing pipeline
   - Performance benchmarking

4. **Community Features**
   - Discussion forums
   - GitHub integration
   - Discord bot

## Contributing

This MVP was built entirely by AI agents to demonstrate the "agentic-native" principle of AOSF.

## License

Apache 2.0

## Contact

- Website: [aosf.org](https://aosf.org) (coming soon)
- GitHub: [@agentic-osf](https://github.com/agentic-osf)
- Email: hello@aosf.org

---

**Launching at AI Vision Forum Paris • May 2026**

Building the future of open source, one AI interaction at a time.