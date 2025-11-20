const hre = require("hardhat");

/**
 * Script para desplegar SimpleStorage en cualquier red
 * Uso: npx hardhat run scripts/deploy.js --network baseSepolia
 */
async function main() {
  console.log("🚀 Iniciando despliegue de SimpleStorage...\n");

  // Obtener la cuenta que desplegará el contrato
  const [deployer] = await hre.ethers.getSigners();
  const balance = await hre.ethers.provider.getBalance(deployer.address);

  console.log("📝 Información del despliegue:");
  console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
  console.log("Network:", hre.network.name);
  console.log("Chain ID:", (await hre.ethers.provider.getNetwork()).chainId);
  console.log("Deployer address:", deployer.address);
  console.log("Balance:", hre.ethers.formatEther(balance), "ETH");
  console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n");

  // Verificar que hay suficiente balance
  if (balance === 0n) {
    console.log("❌ Error: No hay ETH en la cuenta del deployer");
    console.log("💡 Para Base Sepolia, obtén ETH de prueba en:");
    console.log("   https://www.coinbase.com/faucets/base-ethereum-sepolia-faucet\n");
    process.exit(1);
  }

  // Desplegar el contrato
  const initialValue = 42;
  console.log("📦 Desplegando SimpleStorage con valor inicial:", initialValue);
  
  const SimpleStorage = await hre.ethers.getContractFactory("SimpleStorage");
  const simpleStorage = await SimpleStorage.deploy(initialValue);
  
  console.log("⏳ Esperando confirmación...");
  await simpleStorage.waitForDeployment();
  
  const contractAddress = await simpleStorage.getAddress();
  
  console.log("\n✅ ¡Contrato desplegado exitosamente!");
  console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
  console.log("📍 Contract address:", contractAddress);
  console.log("🔗 Block explorer:", getExplorerUrl(hre.network.name, contractAddress));
  console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n");

  // Verificar el contrato (opcional)
  if (hre.network.name !== "hardhat" && hre.network.name !== "localhost") {
    console.log("⏳ Esperando 30 segundos antes de verificar...");
    await sleep(30000);
    
    try {
      console.log("🔍 Verificando contrato en el block explorer...");
      await hre.run("verify:verify", {
        address: contractAddress,
        constructorArguments: [initialValue],
      });
      console.log("✅ Contrato verificado exitosamente\n");
    } catch (error) {
      console.log("⚠️  Error al verificar:", error.message, "\n");
    }
  }
}

function getExplorerUrl(network, address) {
  switch(network) {
    case "baseSepolia":
      return `https://sepolia-explorer.base.org/address/${address}`;
    case "base":
      return `https://base.blockscout.com/address/${address}`;
    default:
      return "N/A";
  }
}

function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

// Ejecutar el script
main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error("❌ Error durante el despliegue:", error);
    process.exit(1);
  });
