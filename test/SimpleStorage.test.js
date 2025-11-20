const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("SimpleStorage", function () {
  let simpleStorage;
  let owner;
  let otherAccount;

  // Se ejecuta antes de cada test
  beforeEach(async function () {
    // Obtener las cuentas de prueba
    [owner, otherAccount] = await ethers.getSigners();

    // Desplegar el contrato con valor inicial de 100
    const SimpleStorage = await ethers.getContractFactory("SimpleStorage");
    simpleStorage = await SimpleStorage.deploy(100);
    await simpleStorage.waitForDeployment();
  });

  describe("Deployment", function () {
    it("Debe establecer el valor inicial correcto", async function () {
      expect(await simpleStorage.getValue()).to.equal(100);
    });

    it("Debe establecer el owner correcto", async function () {
      expect(await simpleStorage.owner()).to.equal(owner.address);
    });

    it("Debe inicializar updateCount en 0", async function () {
      expect(await simpleStorage.updateCount()).to.equal(0);
    });
  });

  describe("Store", function () {
    it("Debe almacenar un nuevo valor", async function () {
      await simpleStorage.store(200);
      expect(await simpleStorage.getValue()).to.equal(200);
    });

    it("Debe incrementar updateCount al almacenar", async function () {
      await simpleStorage.store(200);
      expect(await simpleStorage.updateCount()).to.equal(1);
      
      await simpleStorage.store(300);
      expect(await simpleStorage.updateCount()).to.equal(2);
    });

    it("Debe emitir evento ValueStored", async function () {
      const tx = await simpleStorage.store(200);
      const receipt = await tx.wait();
      const block = await ethers.provider.getBlock(receipt.blockNumber);
      
      await expect(tx)
        .to.emit(simpleStorage, "ValueStored")
        .withArgs(200, owner.address, block.timestamp);
    });

    it("Permite que cualquier cuenta almacene un valor", async function () {
      await simpleStorage.connect(otherAccount).store(500);
      expect(await simpleStorage.getValue()).to.equal(500);
    });
  });

  describe("Retrieve", function () {
    it("Debe recuperar el valor almacenado", async function () {
      await simpleStorage.store(300);
      const tx = await simpleStorage.retrieve();
      await tx.wait();
      expect(await simpleStorage.getValue()).to.equal(300);
    });

    it("Debe emitir evento ValueRetrieved", async function () {
      await simpleStorage.store(300);
      await expect(simpleStorage.retrieve())
        .to.emit(simpleStorage, "ValueRetrieved")
        .withArgs(300, owner.address);
    });
  });

  describe("Increment", function () {
    it("Debe incrementar el valor en 1", async function () {
      await simpleStorage.increment();
      expect(await simpleStorage.getValue()).to.equal(101);
    });

    it("Debe incrementar updateCount", async function () {
      await simpleStorage.increment();
      expect(await simpleStorage.updateCount()).to.equal(1);
    });
  });

  describe("Decrement", function () {
    it("Debe decrementar el valor en 1", async function () {
      await simpleStorage.decrement();
      expect(await simpleStorage.getValue()).to.equal(99);
    });

    it("Debe revertir si el valor es 0", async function () {
      await simpleStorage.store(0);
      await expect(simpleStorage.decrement())
        .to.be.revertedWith("Value cannot be negative");
    });
  });

  describe("Reset", function () {
    it("Debe resetear el valor a 0 cuando lo llama el owner", async function () {
      await simpleStorage.store(500);
      await simpleStorage.reset();
      expect(await simpleStorage.getValue()).to.equal(0);
    });

    it("Debe revertir si no lo llama el owner", async function () {
      await expect(simpleStorage.connect(otherAccount).reset())
        .to.be.revertedWith("Only owner can reset");
    });

    it("Debe incrementar updateCount al resetear", async function () {
      await simpleStorage.reset();
      expect(await simpleStorage.updateCount()).to.equal(1);
    });
  });
});
