import React, { useState, useMemo } from 'react';
import { DollarSign, Send, TrendingUp, TrendingDown, Filter, Loader2, CheckCircle, AlertCircle } from 'lucide-react';

// Initial mock data
const initialTransactions = [
  { id: 1, date: '2024-12-20', description: 'Salary Deposit', amount: 5000, type: 'credit' },
  { id: 2, date: '2024-12-19', description: 'Starbucks', amount: 15.50, type: 'debit' },
  { id: 3, date: '2024-12-18', description: 'Amazon Purchase', amount: 89.99, type: 'debit' },
  { id: 4, date: '2024-12-17', description: 'Freelance Payment', amount: 1200, type: 'credit' },
  { id: 5, date: '2024-12-16', description: 'Grocery Store', amount: 125.30, type: 'debit' },
  { id: 6, date: '2024-12-15', description: 'Netflix Subscription', amount: 15.99, type: 'debit' },
  { id: 7, date: '2024-12-14', description: 'Gas Station', amount: 45.00, type: 'debit' },
  { id: 8, date: '2024-12-13', description: 'Investment Returns', amount: 350, type: 'credit' },
];

const initialBalance = 12500.00;

// Format currency
const formatCurrency = (amount) => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
  }).format(amount);
};

// Balance Card Component
const BalanceCard = ({ balance }) => {
  return (
    <div className="bg-gradient-to-br from-blue-600 to-purple-600 rounded-2xl p-8 text-white shadow-xl">
      <div className="flex items-center gap-2 mb-2">
        <DollarSign className="w-5 h-5" />
        <p className="text-sm font-medium opacity-90">Current Balance</p>
      </div>
      <h1 className="text-5xl font-bold tracking-tight">{formatCurrency(balance)}</h1>
      <p className="text-sm opacity-75 mt-3">Available funds</p>
    </div>
  );
};

// Transaction List Component
const TransactionList = ({ transactions, filter }) => {
  const filteredTransactions = useMemo(() => {
    if (filter === 'all') return transactions;
    if (filter === 'income') return transactions.filter(t => t.type === 'credit');
    if (filter === 'expenses') return transactions.filter(t => t.type === 'debit');
    return transactions;
  }, [transactions, filter]);

  return (
    <div className="bg-white rounded-2xl shadow-lg p-6">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">Transaction History</h2>
      <div className="space-y-3">
        {filteredTransactions.length === 0 ? (
          <p className="text-gray-500 text-center py-8">No transactions found</p>
        ) : (
          filteredTransactions.map((transaction) => (
            <div
              key={transaction.id}
              className="flex items-center justify-between p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors"
            >
              <div className="flex items-center gap-4">
                <div className={`p-2 rounded-full ${transaction.type === 'credit' ? 'bg-green-100' : 'bg-red-100'}`}>
                  {transaction.type === 'credit' ? (
                    <TrendingUp className="w-5 h-5 text-green-600" />
                  ) : (
                    <TrendingDown className="w-5 h-5 text-red-600" />
                  )}
                </div>
                <div>
                  <p className="font-semibold text-gray-800">{transaction.description}</p>
                  <p className="text-sm text-gray-500">{transaction.date}</p>
                </div>
              </div>
              <div className={`text-lg font-bold ${transaction.type === 'credit' ? 'text-green-600' : 'text-red-600'}`}>
                {transaction.type === 'credit' ? '+' : '-'}{formatCurrency(transaction.amount)}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

// Transfer Form Component
const TransferForm = ({ balance, onTransfer }) => {
  const [recipientName, setRecipientName] = useState('');
  const [amount, setAmount] = useState('');
  const [date, setDate] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async () => {
    setError('');
    setSuccess(false);

    // Validation
    const amountNum = parseFloat(amount);
    
    if (!recipientName.trim()) {
      setError('Please enter recipient name');
      return;
    }

    if (!amount || isNaN(amountNum) || amountNum <= 0) {
      setError('Amount must be a number greater than 0');
      return;
    }

    if (amountNum > balance) {
      setError('Insufficient Funds');
      return;
    }

    if (!date) {
      setError('Please select a date');
      return;
    }

    // Simulate loading
    setIsLoading(true);
    
    await new Promise(resolve => setTimeout(resolve, 1500));

    // Process transfer
    onTransfer({
      recipientName,
      amount: amountNum,
      date,
    });

    setIsLoading(false);
    setSuccess(true);
    
    // Reset form
    setRecipientName('');
    setAmount('');
    setDate('');

    // Clear success message after 3 seconds
    setTimeout(() => setSuccess(false), 3000);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !isLoading) {
      handleSubmit();
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-lg p-6">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">Transfer Money</h2>
      
      {error && (
        <div className="mb-4 p-4 bg-red-50 border border-red-200 rounded-xl flex items-center gap-2 text-red-700">
          <AlertCircle className="w-5 h-5" />
          <span>{error}</span>
        </div>
      )}

      {success && (
        <div className="mb-4 p-4 bg-green-50 border border-green-200 rounded-xl flex items-center gap-2 text-green-700">
          <CheckCircle className="w-5 h-5" />
          <span>Transfer successful!</span>
        </div>
      )}

      <div className="space-y-4">
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Recipient Name
          </label>
          <input
            type="text"
            value={recipientName}
            onChange={(e) => setRecipientName(e.target.value)}
            onKeyPress={handleKeyPress}
            className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
            placeholder="Enter recipient name"
            disabled={isLoading}
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Amount
          </label>
          <div className="relative">
            <span className="absolute left-4 top-3.5 text-gray-500 text-lg">$</span>
            <input
              type="number"
              step="0.01"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              onKeyPress={handleKeyPress}
              className="w-full pl-8 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
              placeholder="0.00"
              disabled={isLoading}
            />
          </div>
          <p className="text-sm text-gray-500 mt-1">Available: {formatCurrency(balance)}</p>
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Date <span className="text-red-500">*</span>
          </label>
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            max={new Date().toISOString().split('T')[0]}
            className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
            disabled={isLoading}
          />
        </div>

        <button
          onClick={handleSubmit}
          disabled={isLoading}
          className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white font-bold py-3 px-6 rounded-xl hover:shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
        >
          {isLoading ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin" />
              Processing...
            </>
          ) : (
            <>
              <Send className="w-5 h-5" />
              Send Money
            </>
          )}
        </button>
      </div>
    </div>
  );
};

// Main App Component
const App = () => {
  const [balance, setBalance] = useState(initialBalance);
  const [transactions, setTransactions] = useState(initialTransactions);
  const [filter, setFilter] = useState('all');

  const handleTransfer = ({ recipientName, amount, date }) => {
    // Update balance
    setBalance(prev => prev - amount);

    // Add new transaction
    const newTransaction = {
      id: Date.now(),
      date: date,
      description: `Transfer to ${recipientName}`,
      amount: amount,
      type: 'debit',
    };

    setTransactions(prev => [newTransaction, ...prev]);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center gap-3">
            <div className="bg-gradient-to-br from-blue-600 to-purple-600 p-2 rounded-xl">
              <DollarSign className="w-6 h-6 text-white" />
            </div>
            <h1 className="text-3xl font-bold text-gray-900">Pocket Bank</h1>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Balance Card */}
        <div className="mb-8">
          <BalanceCard balance={balance} />
        </div>

        {/* Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Transfer Form */}
          <div className="lg:col-span-1">
            <TransferForm balance={balance} onTransfer={handleTransfer} />
          </div>

          {/* Transaction List */}
          <div className="lg:col-span-2">
            {/* Filter Buttons */}
            <div className="flex items-center gap-2 mb-4 flex-wrap">
              <Filter className="w-5 h-5 text-gray-600" />
              <button
                onClick={() => setFilter('all')}
                className={`px-4 py-2 rounded-lg font-semibold transition-all ${
                  filter === 'all'
                    ? 'bg-blue-600 text-white shadow-md'
                    : 'bg-white text-gray-700 hover:bg-gray-100'
                }`}
              >
                All
              </button>
              <button
                onClick={() => setFilter('income')}
                className={`px-4 py-2 rounded-lg font-semibold transition-all ${
                  filter === 'income'
                    ? 'bg-green-600 text-white shadow-md'
                    : 'bg-white text-gray-700 hover:bg-gray-100'
                }`}
              >
                Income
              </button>
              <button
                onClick={() => setFilter('expenses')}
                className={`px-4 py-2 rounded-lg font-semibold transition-all ${
                  filter === 'expenses'
                    ? 'bg-red-600 text-white shadow-md'
                    : 'bg-white text-gray-700 hover:bg-gray-100'
                }`}
              >
                Expenses
              </button>
            </div>

            <TransactionList transactions={transactions} filter={filter} />
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="mt-16 py-8 text-center text-gray-500 text-sm">
        <p>Pocket Bank Dashboard © 2024 - Secure & Trusted Banking</p>
      </footer>
    </div>
  );
};

export default App;
