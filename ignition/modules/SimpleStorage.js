const { buildModule } = require("@nomicfoundation/hardhat-ignition/modules");

/**
 * Módulo de Hardhat Ignition para desplegar SimpleStorage
 * Uso: npx hardhat ignition deploy ./ignition/modules/SimpleStorage.js --network baseSepolia
 */
module.exports = buildModule("SimpleStorageModule", (m) => {
  // Valor inicial para el contrato
  const initialValue = m.getParameter("initialValue", 42);

  // Desplegar el contrato SimpleStorage
  const simpleStorage = m.contract("SimpleStorage", [initialValue]);

  // Retornar la instancia del contrato
  return { simpleStorage };
});
