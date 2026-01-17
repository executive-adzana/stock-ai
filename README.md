# StockAI Investment Web App

A comprehensive Next.js investment platform with real-time stock data, TradingView charts, news sentiment analysis, technical indicators, and AI-powered insights.

## 🚀 Quick Start

### 1. Install Dependencies
\`\`\`bash
npm install
\`\`\`

### 2. Configure API Keys

Create a `.env.local` file in the project root:

\`\`\`bash
cp env.example .env.local
\`\`\`

Then add your API keys:

\`\`\`env
NEXT_PUBLIC_FINNHUB_API_KEY=your_finnhub_api_key_here
NEXT_PUBLIC_NEWS_API_KEY=your_news_api_key_here
\`\`\`

**Get your free API keys:**
- **Finnhub**: [https://finnhub.io/](https://finnhub.io/) (Required)
- **NewsAPI**: [https://newsapi.org/](https://newsapi.org/) (Optional)

### 3. Run Development Server

\`\`\`bash
npm run dev
\`\`\`

Open [http://localhost:3000](http://localhost:3000) in your browser.

### 4. Build for Production

\`\`\`bash
npm run build
npm start
\`\`\`

## ✨ Features

- 📊 **Real-Time Stock Data** - Live prices and company information
- 📈 **TradingView Charts** - Interactive charts with technical analysis
- 📰 **News & Sentiment** - Latest news with AI-powered sentiment analysis
- 🎯 **Technical Indicators** - RSI, MACD, Moving Averages
- 🤖 **AI Insights** - Automated recommendations and risk analysis
- ⭐ **Watchlist** - Save and track your favorite stocks
- 🔍 **Smart Search** - Autocomplete stock search
- 📱 **Responsive Design** - Works on mobile, tablet, and desktop

## 🛠 Tech Stack

- **Framework**: Next.js 16 with App Router
- **Styling**: Tailwind CSS v3
- **Language**: TypeScript
- **APIs**: Finnhub (stock data), NewsAPI (news)
- **Charts**: TradingView Widget

## 📖 Usage

1. **Search for a stock** using the search bar (e.g., AAPL, TSLA, GOOGL)
2. **View real-time data**, charts, and news on the stock detail page
3. **Analyze** technical indicators and AI insights
4. **Add to watchlist** to track your favorite stocks

## ⚠️ Disclaimer

This application is for informational purposes only and should not be considered as financial advice. Always conduct your own research and consult with a qualified financial advisor before making investment decisions.

## 📝 License

This project is for personal use.
