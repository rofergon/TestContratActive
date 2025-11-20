# 🚀 Hardhat Project - Base Sepolia

Development environment for Solidity Smart Contracts configured for Base Sepolia testnet.

## 📋 Network Information

### Base Sepolia Testnet
- **Network Name**: Base Sepolia
- **Chain ID**: 84532
- **RPC Endpoint**: https://sepolia.base.org
- **Currency Symbol**: ETH
- **Block Explorer**: https://sepolia-explorer.base.org
- **Faucet**: https://www.coinbase.com/faucets/base-ethereum-sepolia-faucet

### Base Mainnet
- **Network Name**: Base Mainnet
- **Chain ID**: 8453
- **RPC Endpoint**: https://mainnet.base.org
- **Currency Symbol**: ETH
- **Block Explorer**: https://base.blockscout.com/

## 🛠️ Installation

```bash
# Install dependencies
npm install
```

## ⚙️ Configuration

1. Copy the environment variables example file:
```bash
copy .env.example .env
```

2. Edit `.env` and configure your variables:
```env
PRIVATE_KEY=your_private_key_without_0x
BASE_SEPOLIA_RPC=https://sepolia.base.org
BASESCAN_API_KEY=your_optional_api_key
```

### 🔑 Getting a Private Key

1. Open MetaMask or your preferred wallet
2. Go to account settings
3. Export your private key
4. **⚠️ IMPORTANT**: Use a test wallet, NEVER use your main wallet

### 💧 Getting Test ETH

Visit the official Base Sepolia faucet:
- https://www.coinbase.com/faucets/base-ethereum-sepolia-faucet

## 📝 Available Commands

### Compile Contracts
```bash
npx hardhat compile
```

### Run Tests
```bash
npx hardhat test
```

### Tests with Coverage
```bash
npx hardhat coverage
```

### Deploy to Base Sepolia
```bash
# Method 1: Using Hardhat Ignition (recommended)
npx hardhat ignition deploy ./ignition/modules/SimpleStorage.js --network baseSepolia

# Method 2: Using deployment script
npx hardhat run scripts/deploy.js --network baseSepolia
```

### Deploy to Local Network
```bash
# Terminal 1: Start local node
npx hardhat node

# Terminal 2: Deploy
npx hardhat ignition deploy ./ignition/modules/SimpleStorage.js --network localhost
```

### Verify Contract
```bash
npx hardhat verify --network baseSepolia CONTRACT_ADDRESS 42
```

### Open Hardhat Console
```bash
# Local console
npx hardhat console

# Base Sepolia console
npx hardhat console --network baseSepolia
```

## 📁 Project Structure

```
TestContratActive/
├── contracts/              # Solidity Smart Contracts
│   └── SimpleStorage.sol   # Example contract
├── scripts/                # Deployment scripts
│   └── deploy.js          # Deployment script
├── test/                   # Tests
│   └── SimpleStorage.test.js
├── ignition/               # Hardhat Ignition modules
│   └── modules/
│       └── SimpleStorage.js
├── hardhat.config.js       # Hardhat configuration
├── .env.example           # Environment variables example
├── .gitignore            # Files to ignore in git
└── package.json          # Project dependencies
```

## 🧪 Example Contract: SimpleStorage

The `SimpleStorage.sol` contract includes the following features:

- ✅ `store(uint256)` - Stores a value
- ✅ `retrieve()` - Retrieves the stored value
- ✅ `getValue()` - Gets the value (view)
- ✅ `increment()` - Increments the value by 1
- ✅ `decrement()` - Decrements the value by 1
- ✅ `reset()` - Resets the value to 0 (owner only)

### Events
- `ValueStored` - Emitted when a value is stored
- `ValueRetrieved` - Emitted when a value is retrieved

## 🔗 Recommended RPC Providers

For production or intensive development, consider using these providers:

- **Alchemy**: https://www.alchemy.com/
- **Infura**: https://www.infura.io/
- **QuickNode**: https://www.quicknode.com/
- **Blast**: https://blastapi.io/

Configure them in your `.env` file:
```env
BASE_SEPOLIA_RPC=https://base-sepolia.g.alchemy.com/v2/YOUR_API_KEY
```

## 📚 Additional Resources

- [Hardhat Documentation](https://v2.hardhat.org/)
- [Base Documentation](https://docs.base.org/)
- [Solidity Documentation](https://docs.soliditylang.org/)
- [Ethers.js Docs](https://docs.ethers.org/)

## 🔒 Security

- ⚠️ **NEVER** upload your `.env` file to git
- ⚠️ **NEVER** share your private key
- ✅ Use test wallets for development
- ✅ Audit your contracts before production

## 📄 License

MIT

## 🤝 Contributing

Contributions are welcome. Please open an issue or pull request.

---

Made with ❤️ for Base Sepolia development
