// SPDX-License-Identifier: MIT
pragma solidity ^0.8.28;

/**
 * @title SimpleStorage
 * @dev Contrato dummy para probar compilación y despliegue en Base Sepolia
 * @notice Este contrato almacena y recupera un valor numérico
 */
contract SimpleStorage {
    // Variable de estado que almacena un número
    uint256 private storedValue;
    
    // Address del dueño del contrato
    address public owner;
    
    // Contador de cuántas veces se ha actualizado el valor
    uint256 public updateCount;
    
    // Evento que se emite cuando se almacena un nuevo valor
    event ValueStored(uint256 indexed newValue, address indexed updatedBy, uint256 timestamp);
    
    // Evento que se emite cuando se recupera el valor
    event ValueRetrieved(uint256 indexed value, address indexed requestedBy);
    
    /**
     * @dev Constructor que inicializa el contrato
     * @param _initialValue Valor inicial para almacenar
     */
    constructor(uint256 _initialValue) {
        owner = msg.sender;
        storedValue = _initialValue;
        updateCount = 0;
        
        emit ValueStored(_initialValue, msg.sender, block.timestamp);
    }
    
    /**
     * @dev Almacena un nuevo valor
     * @param _value El nuevo valor a almacenar
     */
    function store(uint256 _value) public {
        storedValue = _value;
        updateCount++;
        
        emit ValueStored(_value, msg.sender, block.timestamp);
    }
    
    /**
     * @dev Recupera el valor almacenado
     * @return El valor almacenado actualmente
     */
    function retrieve() public returns (uint256) {
        emit ValueRetrieved(storedValue, msg.sender);
        return storedValue;
    }
    
    /**
     * @dev Recupera el valor almacenado (versión view)
     * @return El valor almacenado actualmente
     */
    function getValue() public view returns (uint256) {
        return storedValue;
    }
    
    /**
     * @dev Incrementa el valor almacenado en 1
     */
    function increment() public {
        storedValue++;
        updateCount++;
        
        emit ValueStored(storedValue, msg.sender, block.timestamp);
    }
    
    /**
     * @dev Decrementa el valor almacenado en 1
     */
    function decrement() public {
        require(storedValue > 0, "Value cannot be negative");
        storedValue--;
        updateCount++;
        
        emit ValueStored(storedValue, msg.sender, block.timestamp);
    }
    
    /**
     * @dev Resetea el valor a 0 (solo el dueño puede ejecutar)
     */
    function reset() public {
        require(msg.sender == owner, "Only owner can reset");
        storedValue = 0;
        updateCount++;
        
        emit ValueStored(0, msg.sender, block.timestamp);
    }
}
