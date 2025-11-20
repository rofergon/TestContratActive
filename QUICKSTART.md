# ⚡ Inicio Rápido

## 🎯 Configuración Inicial (3 pasos)

### 1. Configurar Variables de Entorno
```bash
# Copia el archivo de ejemplo
copy .env.example .env

# Edita .env y añade tu clave privada
# PRIVATE_KEY=tu_clave_privada_sin_0x
```

### 2. Compilar el Contrato
```bash
npm run compile
```

### 3. Ejecutar Tests
```bash
npm run test
```

## 🚀 Desplegar en Base Sepolia

### Paso 1: Obtener ETH de prueba
Visita: https://www.coinbase.com/faucets/base-ethereum-sepolia-faucet

### Paso 2: Desplegar
```bash
npm run deploy:sepolia
```

## 📝 Comandos NPM Disponibles

```bash
npm run compile          # Compilar contratos
npm run test            # Ejecutar tests
npm run test:gas        # Tests con reporte de gas
npm run coverage        # Cobertura de código
npm run deploy:local    # Desplegar en red local
npm run deploy:sepolia  # Desplegar en Base Sepolia
npm run node           # Iniciar nodo local
npm run clean          # Limpiar artifacts
npm run console:local  # Consola local
npm run console:sepolia # Consola Base Sepolia
```

## 🔧 Comandos Hardhat Directos

```bash
# Compilar
npx hardhat compile

# Tests
npx hardhat test

# Desplegar con Ignition
npx hardhat ignition deploy ./ignition/modules/SimpleStorage.js --network baseSepolia

# Desplegar con script
npx hardhat run scripts/deploy.js --network baseSepolia

# Interactuar con contrato
npx hardhat run scripts/interact.js --network baseSepolia

# Verificar contrato
npx hardhat verify --network baseSepolia DIRECCION_CONTRATO 42

# Iniciar nodo local
npx hardhat node

# Consola interactiva
npx hardhat console --network baseSepolia

# Limpiar artifacts
npx hardhat clean
```

## 📊 Estructura del Proyecto

```
TestContratActive/
├── contracts/
│   └── SimpleStorage.sol       # ✅ Contrato principal
├── scripts/
│   ├── deploy.js              # ✅ Script de deployment
│   └── interact.js            # ✅ Script de interacción
├── test/
│   └── SimpleStorage.test.js  # ✅ Tests completos
├── ignition/modules/
│   └── SimpleStorage.js       # ✅ Módulo Ignition
├── hardhat.config.js          # ✅ Configuración
├── .env.example              # ✅ Template de variables
├── .gitignore               # ✅ Git ignore
├── package.json             # ✅ NPM scripts
└── README.md               # ✅ Documentación completa
```

## 🌐 Información de Red

### Base Sepolia Testnet
- **Chain ID**: 84532
- **RPC**: https://sepolia.base.org
- **Explorer**: https://sepolia-explorer.base.org
- **Faucet**: https://www.coinbase.com/faucets/base-ethereum-sepolia-faucet

## 🎓 Ejemplo de Uso

```javascript
// En la consola de Hardhat (npx hardhat console --network baseSepolia)
const SimpleStorage = await ethers.getContractFactory("SimpleStorage");
const contract = await SimpleStorage.deploy(100);
await contract.waitForDeployment();

console.log("Deployed to:", await contract.getAddress());

// Interactuar
await contract.store(42);
console.log("Value:", await contract.getValue());
await contract.increment();
console.log("New value:", await contract.getValue());
```

## ⚠️ Seguridad

- ✅ Archivo `.env` está en `.gitignore`
- ✅ Nunca subas tu `.env` a git
- ✅ Usa wallet de prueba, no tu wallet principal
- ✅ Revisa transacciones antes de firmar

## 📚 Más Información

Ver `README.md` para documentación completa.

---

¿Necesitas ayuda? Revisa:
- [Documentación de Hardhat](https://v2.hardhat.org/)
- [Documentación de Base](https://docs.base.org/)
- [Faucet Base Sepolia](https://www.coinbase.com/faucets/base-ethereum-sepolia-faucet)
