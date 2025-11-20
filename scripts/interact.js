const hre = require("hardhat");

/**
 * Script de ejemplo para interactuar con un contrato desplegado
 * Uso: npx hardhat run scripts/interact.js --network baseSepolia
 */

async function main() {
  // IMPORTANTE: Reemplaza esta dirección con la de tu contrato desplegado
  const CONTRACT_ADDRESS = "0x_TU_CONTRATO_AQUI";

  console.log("🔗 Interactuando con SimpleStorage...\n");
  console.log("Network:", hre.network.name);
  console.log("Contract Address:", CONTRACT_ADDRESS, "\n");

  // Obtener la cuenta que ejecutará las transacciones
  const [signer] = await hre.ethers.getSigners();
  console.log("Account:", signer.address);

  // Conectar con el contrato
  const SimpleStorage = await hre.ethers.getContractFactory("SimpleStorage");
  const simpleStorage = SimpleStorage.attach(CONTRACT_ADDRESS);

  try {
    // 1. Leer el valor actual
    console.log("\n📖 Leyendo valor actual...");
    const currentValue = await simpleStorage.getValue();
    console.log("   Valor actual:", currentValue.toString());

    // 2. Leer el owner
    const owner = await simpleStorage.owner();
    console.log("   Owner:", owner);

    // 3. Leer el contador de actualizaciones
    const updateCount = await simpleStorage.updateCount();
    console.log("   Update count:", updateCount.toString());

    // 4. Almacenar un nuevo valor
    console.log("\n✍️  Almacenando nuevo valor (999)...");
    const tx1 = await simpleStorage.store(999);
    console.log("   TX hash:", tx1.hash);
    await tx1.wait();
    console.log("   ✅ Confirmado");

    // 5. Verificar el nuevo valor
    const newValue = await simpleStorage.getValue();
    console.log("   Nuevo valor:", newValue.toString());

    // 6. Incrementar el valor
    console.log("\n⬆️  Incrementando valor...");
    const tx2 = await simpleStorage.increment();
    await tx2.wait();
    console.log("   ✅ Valor incrementado a:", (await simpleStorage.getValue()).toString());

    // 7. Decrementar el valor
    console.log("\n⬇️  Decrementando valor...");
    const tx3 = await simpleStorage.decrement();
    await tx3.wait();
    console.log("   ✅ Valor decrementado a:", (await simpleStorage.getValue()).toString());

    // 8. Estado final
    console.log("\n📊 Estado final:");
    console.log("   Valor:", (await simpleStorage.getValue()).toString());
    console.log("   Update count:", (await simpleStorage.updateCount()).toString());

  } catch (error) {
    console.error("\n❌ Error:", error.message);
  }

  console.log("\n✅ Script completado");
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });
