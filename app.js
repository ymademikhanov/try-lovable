// Stock Cooldown Checker - App Logic
class StockCooldownChecker {
    constructor() {
        this.stocks = [];
        this.currentFilter = 'all';
        this.COOLDOWN_DAYS = 30;
        this.init();
    }

    init() {
        this.loadStocks();
        this.setupEventListeners();
        this.setDefaultDate();
        this.renderStocks();
        this.updateStats();
        // Update countdown every minute
        setInterval(() => this.renderStocks(), 60000);
    }

    setupEventListeners() {
        // Form submission
        document.getElementById('addStockForm').addEventListener('submit', (e) => {
            e.preventDefault();
            this.addStock();
        });

        // Clear all button
        document.getElementById('clearAllBtn').addEventListener('click', () => {
            if (confirm('Are you sure you want to clear all stock positions?')) {
                this.clearAll();
            }
        });

        // Filter tabs
        document.querySelectorAll('.tab-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                this.setFilter(e.target.dataset.filter);
            });
        });
    }

    setDefaultDate() {
        const today = new Date().toISOString().split('T')[0];
        document.getElementById('purchaseDate').value = today;
    }

    addStock() {
        const ticker = document.getElementById('ticker').value.trim().toUpperCase();
        const shares = parseFloat(document.getElementById('shares').value);
        const purchaseDate = document.getElementById('purchaseDate').value;
        const purchasePrice = document.getElementById('purchasePrice').value;

        if (!ticker || !shares || !purchaseDate) {
            alert('Please fill in all required fields');
            return;
        }

        const stock = {
            id: Date.now(),
            ticker,
            shares,
            purchaseDate,
            purchasePrice: purchasePrice ? parseFloat(purchasePrice) : null,
            addedAt: new Date().toISOString()
        };

        this.stocks.push(stock);
        this.saveStocks();
        this.renderStocks();
        this.updateStats();

        // Reset form
        document.getElementById('addStockForm').reset();
        this.setDefaultDate();

        // Show success feedback
        this.showNotification(`Added ${shares} shares of ${ticker}`);
    }

    deleteStock(id) {
        const stock = this.stocks.find(s => s.id === id);
        if (stock && confirm(`Delete ${stock.shares} shares of ${stock.ticker}?`)) {
            this.stocks = this.stocks.filter(s => s.id !== id);
            this.saveStocks();
            this.renderStocks();
            this.updateStats();
            this.showNotification(`Deleted ${stock.ticker}`);
        }
    }

    clearAll() {
        this.stocks = [];
        this.saveStocks();
        this.renderStocks();
        this.updateStats();
        this.showNotification('All positions cleared');
    }

    setFilter(filter) {
        this.currentFilter = filter;

        // Update active tab
        document.querySelectorAll('.tab-btn').forEach(btn => {
            btn.classList.toggle('active', btn.dataset.filter === filter);
        });

        this.renderStocks();
    }

    calculateCooldown(purchaseDate) {
        const purchase = new Date(purchaseDate);
        const now = new Date();
        const sellDate = new Date(purchase);
        sellDate.setDate(sellDate.getDate() + this.COOLDOWN_DAYS);

        const daysRemaining = Math.ceil((sellDate - now) / (1000 * 60 * 60 * 24));
        const isTradeable = daysRemaining <= 0;

        return {
            purchaseDate: purchase,
            sellDate,
            daysRemaining: Math.max(0, daysRemaining),
            isTradeable,
            hoursRemaining: isTradeable ? 0 : Math.ceil((sellDate - now) / (1000 * 60 * 60))
        };
    }

    formatDate(date) {
        return new Date(date).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric'
        });
    }

    formatCurrency(amount) {
        return amount ? `$${amount.toFixed(2)}` : 'N/A';
    }

    renderStocks() {
        const stocksList = document.getElementById('stocksList');

        // Filter stocks
        let filteredStocks = [...this.stocks];
        if (this.currentFilter === 'tradeable') {
            filteredStocks = filteredStocks.filter(stock =>
                this.calculateCooldown(stock.purchaseDate).isTradeable
            );
        } else if (this.currentFilter === 'locked') {
            filteredStocks = filteredStocks.filter(stock =>
                !this.calculateCooldown(stock.purchaseDate).isTradeable
            );
        }

        // Sort by purchase date (newest first)
        filteredStocks.sort((a, b) => new Date(b.purchaseDate) - new Date(a.purchaseDate));

        if (filteredStocks.length === 0) {
            const emptyMessage = this.currentFilter === 'all'
                ? 'No stock positions yet. Add your first purchase above!'
                : this.currentFilter === 'tradeable'
                    ? 'No tradeable positions yet. All stocks are in cooldown.'
                    : 'No stocks in cooldown. All positions are tradeable!';

            stocksList.innerHTML = `<p class="empty-state">${emptyMessage}</p>`;
            return;
        }

        stocksList.innerHTML = filteredStocks.map(stock => {
            const cooldown = this.calculateCooldown(stock.purchaseDate);
            const totalValue = stock.purchasePrice ? stock.shares * stock.purchasePrice : null;

            return `
                <div class="stock-card ${cooldown.isTradeable ? 'tradeable' : 'locked'}">
                    <div>
                        <div class="stock-header">
                            <span class="stock-ticker">${stock.ticker}</span>
                            <span class="status-badge ${cooldown.isTradeable ? 'tradeable' : 'locked'}">
                                ${cooldown.isTradeable ? '✓ Tradeable' : '⏳ Cooldown'}
                            </span>
                        </div>

                        <div class="stock-info">
                            <div class="info-item">
                                <span class="info-label">Shares</span>
                                <span class="info-value">${stock.shares}</span>
                            </div>

                            <div class="info-item">
                                <span class="info-label">Purchase Date</span>
                                <span class="info-value">${this.formatDate(stock.purchaseDate)}</span>
                            </div>

                            <div class="info-item">
                                <span class="info-label">Can Sell On</span>
                                <span class="info-value">${this.formatDate(cooldown.sellDate)}</span>
                            </div>

                            ${stock.purchasePrice ? `
                                <div class="info-item">
                                    <span class="info-label">Purchase Price</span>
                                    <span class="info-value">${this.formatCurrency(stock.purchasePrice)}</span>
                                </div>
                            ` : ''}

                            ${totalValue ? `
                                <div class="info-item">
                                    <span class="info-label">Total Value</span>
                                    <span class="info-value">${this.formatCurrency(totalValue)}</span>
                                </div>
                            ` : ''}

                            <div class="info-item">
                                <span class="info-label">${cooldown.isTradeable ? 'Status' : 'Time Remaining'}</span>
                                <span class="countdown ${cooldown.isTradeable ? 'complete' : ''}">
                                    ${cooldown.isTradeable
                                        ? '✓ Ready to Trade'
                                        : `${cooldown.daysRemaining}d ${cooldown.hoursRemaining % 24}h`
                                    }
                                </span>
                            </div>
                        </div>
                    </div>

                    <div class="stock-actions">
                        <button class="delete-btn" onclick="app.deleteStock(${stock.id})">Delete</button>
                    </div>
                </div>
            `;
        }).join('');
    }

    updateStats() {
        const tradeableCount = this.stocks.filter(stock =>
            this.calculateCooldown(stock.purchaseDate).isTradeable
        ).length;
        const lockedCount = this.stocks.length - tradeableCount;

        document.getElementById('totalPositions').textContent = this.stocks.length;
        document.getElementById('tradeableCount').textContent = tradeableCount;
        document.getElementById('lockedCount').textContent = lockedCount;
    }

    saveStocks() {
        localStorage.setItem('stockCooldownData', JSON.stringify(this.stocks));
    }

    loadStocks() {
        const saved = localStorage.getItem('stockCooldownData');
        if (saved) {
            try {
                this.stocks = JSON.parse(saved);
            } catch (e) {
                console.error('Error loading stocks:', e);
                this.stocks = [];
            }
        }
    }

    showNotification(message) {
        // Simple notification (could be enhanced with a toast library)
        console.log('Notification:', message);
    }

    // Export data as JSON
    exportData() {
        const dataStr = JSON.stringify(this.stocks, null, 2);
        const dataBlob = new Blob([dataStr], { type: 'application/json' });
        const url = URL.createObjectURL(dataBlob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `stock-cooldown-data-${new Date().toISOString().split('T')[0]}.json`;
        link.click();
    }

    // Import data from JSON
    importData(jsonData) {
        try {
            const imported = JSON.parse(jsonData);
            if (Array.isArray(imported)) {
                this.stocks = imported;
                this.saveStocks();
                this.renderStocks();
                this.updateStats();
                this.showNotification('Data imported successfully');
            }
        } catch (e) {
            alert('Error importing data: Invalid JSON format');
        }
    }
}

// Initialize the app
const app = new StockCooldownChecker();

// Make app available globally for inline event handlers
window.app = app;

// Add keyboard shortcuts
document.addEventListener('keydown', (e) => {
    // Alt+N to focus on ticker input (new stock)
    if (e.altKey && e.key === 'n') {
        e.preventDefault();
        document.getElementById('ticker').focus();
    }
});
