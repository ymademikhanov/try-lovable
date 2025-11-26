# 📊 Stock Cooldown Checker

A web application to track your stock purchases and monitor the 30-day insider trading cooldown period for Trading 212 accounts.

## Features

- ✅ **Track Stock Purchases**: Record stock ticker, shares, purchase date, and price
- ⏰ **30-Day Cooldown Tracking**: Automatically calculates when you can sell stocks
- 📊 **Real-time Status**: See which stocks are tradeable and which are in cooldown
- 💾 **Data Persistence**: All data is saved locally in your browser
- 🔍 **Smart Filtering**: View all positions, only tradeable, or only locked stocks
- 📱 **Responsive Design**: Works on desktop, tablet, and mobile devices
- 🎨 **Clean UI**: Modern, intuitive interface with visual status indicators

## Getting Started

### Installation

1. Clone or download this repository
2. Open `index.html` in your web browser
3. Start tracking your stock purchases!

**No installation, build process, or server required!** Just open the HTML file in any modern browser.

### Usage

#### Adding a Stock Purchase

1. Fill in the form at the top:
   - **Stock Ticker**: The stock symbol (e.g., AAPL, TSLA, MSFT)
   - **Number of Shares**: How many shares you purchased
   - **Purchase Date**: When you bought the stock
   - **Purchase Price** (optional): Price per share at purchase

2. Click "Add Stock" to save the position

#### Viewing Your Positions

- **All Tab**: See all your stock positions
- **Tradeable Tab**: Filter to show only stocks you can sell now
- **In Cooldown Tab**: Show only stocks still in the 30-day cooldown period

#### Understanding the Status

Each stock card shows:
- **Status Badge**:
  - ✓ Tradeable (green) - You can sell this stock
  - ⏳ Cooldown (orange) - Still in the 30-day waiting period
- **Can Sell On**: The exact date when the cooldown ends
- **Time Remaining**: Days and hours until you can sell (if in cooldown)

#### Managing Positions

- **Delete**: Click the "Delete" button on any stock card to remove it
- **Clear All**: Use the "Clear All" button to remove all positions (requires confirmation)

## How It Works

### 30-Day Cooldown Rule

Many insider trading policies require a **30-day waiting period** between purchasing and selling stocks. This app helps you comply with this rule by:

1. Recording the purchase date of each stock position
2. Calculating the earliest sell date (purchase date + 30 days)
3. Showing you the current status and time remaining
4. Automatically updating the countdown daily

### Data Storage

- All data is stored in your browser's localStorage
- No data is sent to any server
- Data persists between browser sessions
- Clear your browser data to reset the app

## Technical Details

### Browser Compatibility

Works in all modern browsers:
- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Opera (latest)

### Technologies Used

- **HTML5**: Structure and semantics
- **CSS3**: Styling with modern features (Grid, Flexbox, animations)
- **Vanilla JavaScript**: No frameworks or dependencies
- **localStorage API**: Client-side data persistence

### File Structure

```
stock-cooldown-checker/
├── index.html      # Main HTML file with UI structure
├── styles.css      # All styling and responsive design
├── app.js          # Application logic and functionality
└── README.md       # This file
```

## Security & Privacy

- ✅ **100% Client-Side**: No server, no tracking, no data collection
- ✅ **Local Storage Only**: Data never leaves your browser
- ✅ **No External Dependencies**: No third-party scripts or CDNs
- ✅ **Offline Capable**: Works without an internet connection

## Keyboard Shortcuts

- **Alt + N**: Focus on the ticker input field to quickly add a new stock

## Tips

1. **Regular Updates**: Visit the app regularly to see updated cooldown timers
2. **Backup Your Data**: Consider exporting your positions periodically
3. **Verify Dates**: Always double-check purchase dates for accuracy
4. **Check Policies**: Confirm your specific insider trading policy requirements (cooldown period may vary)

## Customization

### Changing the Cooldown Period

If your insider trading policy uses a different cooldown period (not 30 days):

1. Open `app.js`
2. Find the line: `this.COOLDOWN_DAYS = 30;`
3. Change `30` to your required number of days
4. Save and reload the page

### Styling

All visual styling is in `styles.css`. You can easily customize:
- Colors (see CSS variables at the top of the file)
- Fonts
- Layout
- Animations

## Limitations

- This app provides tracking only - it cannot prevent you from selling stocks
- Always verify your company's specific insider trading policy
- The app does not connect to Trading 212 or any brokerage API
- Manual data entry is required for each purchase

## Future Enhancements

Potential features for future versions:
- [ ] Export data to CSV
- [ ] Import purchase history from CSV
- [ ] Email notifications when stocks become tradeable
- [ ] Trading 212 API integration (if available)
- [ ] Multiple cooldown periods (different policies)
- [ ] Charts and analytics

## Support

If you encounter any issues:
1. Check that JavaScript is enabled in your browser
2. Try clearing your browser cache
3. Verify you're using a modern browser
4. Check the browser console for error messages

## License

This project is free to use and modify for personal use.

## Disclaimer

**Important**: This app is a tracking tool only and does not constitute legal or financial advice. Always consult your company's insider trading policy and compliance team before trading stocks. The app creator assumes no liability for trading decisions made using this tool.

---

**Happy Trading!** 📈

Remember: When in doubt, wait it out. Compliance is more important than any individual trade.
