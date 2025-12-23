# 💰 Pocket Bank Dashboard

A modern, responsive mini-banking dashboard built with React.js for managing balance, viewing transactions, and transferring money.

## ✨ Features

- 💵 Current Balance Display
- 📊 Transaction History with Filtering
- 💸 Transfer Money with Validation
- ⚡ Real-time Updates
- 📱 Fully Responsive Design
- 🎨 Modern UI/UX

## 🛠️ Tech Stack

- React.js (18.x)
- Tailwind CSS
- Lucide React Icons

## 📦 Installation

```bash
# Clone repository
git clone https://github.com/sirigireddyreddaiahh/pocket-bank-dashboard

# Navigate to project
cd pocket-bank-dashboard

# Install dependencies
npm install

# Install Tailwind CSS dependencies
npm install -D tailwindcss postcss autoprefixer

# Run development server
npm start
```

## 🎯 Features Implemented

### Dashboard View
- Current balance display ($12,500.00)
- Transaction list with Date, Description, Amount, Type
- Filter functionality (All, Income, Expenses)
- Visual indicators for transaction types

### Transfer Money
- Form with Recipient Name, Amount, Date
- Complete validation
- Loading states
- Success/Error messages
- Real-time balance updates

## 📁 Project Structure

```
pocket-bank-dashboard/
├── node_modules/
├── public/
│   └── index.html
├── src/
│   ├── App.js          (Main React Component)
│   ├── index.js        (Entry Point)
│   └── index.css       (Tailwind CSS)
├── .gitignore
├── package.json
├── postcss.config.js
├── tailwind.config.js
└── README.md
```

## 🚀 Getting Started

1. **Install Node.js** from https://nodejs.org/
2. **Clone/Download** this project
3. **Open Terminal** in project folder
4. Run `npm install`
5. Run `npm start`
6. Open browser at `http://localhost:3000`

## 🧪 Testing Features

✅ Check if balance shows $12,500.00  
✅ Check if transactions are visible  
✅ Click filter buttons (All, Income, Expenses)  
✅ Try to send $100 to "John Doe"  
✅ Try to send $20,000 (should show error)  

## 📱 Responsive Design

Fully tested on:
- Desktop (1920x1080, 1366x768)
- Tablet (768px)
- Mobile (375px, 360px)

## 👨‍💻 Author

**Your Name**
- GitHub: [@yourusername](https://github.com/yourusername)
- Email: your.email@example.com

## 📄 License

This project is open source and available under the MIT License.

---

**Made with ❤️ for R1Xchange Technical Assessment**
