const crypto = require('crypto-js');
const { v4: uuidv4 } = require('uuid');

class Block {
  constructor(index, timestamp, data, previousHash = '') {
    this.index = index;
    this.timestamp = timestamp;
    this.data = data;
    this.previousHash = previousHash;
    this.nonce = 0;
    this.hash = this.calculateHash();
  }

  calculateHash() {
    return crypto.SHA256(
      this.index + 
      this.previousHash + 
      this.timestamp + 
      JSON.stringify(this.data) + 
      this.nonce
    ).toString();
  }

  mineBlock(difficulty) {
    const target = Array(difficulty + 1).join("0");
    
    while (this.hash.substring(0, difficulty) !== target) {
      this.nonce++;
      this.hash = this.calculateHash();
    }

    console.log(`⛏️  Block mined: ${this.hash}`);
  }
}

class VaidhIDBlockchain {
  constructor() {
    this.chain = [this.createGenesisBlock()];
    this.difficulty = 2; // Low difficulty for demo
    this.pendingTransactions = [];
    this.miningReward = 0; // No mining reward for identity blockchain
    this.userIdentities = new Map(); // Store user blockchain IDs
    this.documentRegistry = new Map(); // Store document hashes
  }

  createGenesisBlock() {
    const genesisData = {
      type: 'genesis',
      message: 'VaidhID Blockchain Genesis Block',
      timestamp: new Date().toISOString(),
      version: '1.0.0'
    };
    
    return new Block(0, Date.now(), genesisData, "0");
  }

  getLatestBlock() {
    return this.chain[this.chain.length - 1];
  }

  addBlock(newBlock) {
    newBlock.previousHash = this.getLatestBlock().hash;
    newBlock.mineBlock(this.difficulty);
    this.chain.push(newBlock);
  }

  // Create a new user identity on blockchain
  createUserIdentity(phoneNumber, userData) {
    const blockchainID = this.generateDynamicBlockchainID(phoneNumber);
    const encryptedData = this.encryptUserData(userData);
    
    const identityData = {
      type: 'user_identity',
      blockchainID: blockchainID,
      phoneNumber: crypto.SHA256(phoneNumber).toString(), // Hash phone for privacy
      encryptedData: encryptedData,
      timestamp: new Date().toISOString(),
      version: '1.0.0'
    };

    const newBlock = new Block(
      this.chain.length,
      Date.now(),
      identityData
    );

    this.addBlock(newBlock);
    this.userIdentities.set(blockchainID, {
      blockIndex: this.chain.length - 1,
      phoneHash: crypto.SHA256(phoneNumber).toString(),
      createdAt: new Date().toISOString()
    });

    console.log(`✅ User identity created on blockchain: ${blockchainID}`);
    return blockchainID;
  }

  // Store document on blockchain
  storeDocument(blockchainID, documentType, documentData) {
    if (!this.userIdentities.has(blockchainID)) {
      throw new Error('User identity not found');
    }

    const documentHash = crypto.SHA256(JSON.stringify(documentData)).toString();
    const encryptedDoc = this.encryptDocumentData(documentData);

    const documentRecord = {
      type: 'document_storage',
      blockchainID: blockchainID,
      documentType: documentType,
      documentHash: documentHash,
      encryptedData: encryptedDoc,
      timestamp: new Date().toISOString(),
      version: '1.0.0'
    };

    const newBlock = new Block(
      this.chain.length,
      Date.now(),
      documentRecord
    );

    this.addBlock(newBlock);
    
    // Store in document registry
    const docKey = `${blockchainID}_${documentType}`;
    this.documentRegistry.set(docKey, {
      blockIndex: this.chain.length - 1,
      documentHash: documentHash,
      timestamp: new Date().toISOString()
    });

    console.log(`📄 Document stored on blockchain: ${documentType} for ${blockchainID}`);
    return documentHash;
  }

  // Verify document exists without exposing data
  verifyDocument(blockchainID, documentType) {
    const docKey = `${blockchainID}_${documentType}`;
    const docRecord = this.documentRegistry.get(docKey);
    
    if (!docRecord) {
      return {
        exists: false,
        verified: false,
        message: 'Document not found'
      };
    }

    const block = this.chain[docRecord.blockIndex];
    const isValid = this.isChainValid();

    return {
      exists: true,
      verified: isValid,
      documentType: documentType,
      timestamp: docRecord.timestamp,
      blockIndex: docRecord.blockIndex,
      message: isValid ? 'Document verified' : 'Blockchain integrity compromised'
    };
  }

  // Generate dynamic blockchain ID (rotates weekly)
  generateDynamicBlockchainID(phoneNumber) {
    const salt = process.env.BLOCKCHAIN_SALT || 'vaidhid_salt_2024';
    const weekNumber = Math.floor(Date.now() / (7 * 24 * 60 * 60 * 1000));
    const rawID = `${phoneNumber}_${salt}_${weekNumber}`;
    return crypto.SHA256(rawID).toString();
  }

  // Rotate blockchain ID for existing user
  rotateBlockchainID(oldBlockchainID, phoneNumber) {
    if (!this.userIdentities.has(oldBlockchainID)) {
      throw new Error('Old blockchain ID not found');
    }

    const newBlockchainID = this.generateDynamicBlockchainID(phoneNumber);
    
    const rotationRecord = {
      type: 'id_rotation',
      oldBlockchainID: oldBlockchainID,
      newBlockchainID: newBlockchainID,
      timestamp: new Date().toISOString(),
      reason: 'scheduled_rotation'
    };

    const newBlock = new Block(
      this.chain.length,
      Date.now(),
      rotationRecord
    );

    this.addBlock(newBlock);

    // Update user registry
    const userData = this.userIdentities.get(oldBlockchainID);
    this.userIdentities.set(newBlockchainID, {
      ...userData,
      rotatedAt: new Date().toISOString(),
      previousID: oldBlockchainID
    });

    console.log(`🔄 Blockchain ID rotated: ${oldBlockchainID} → ${newBlockchainID}`);
    return newBlockchainID;
  }

  // Encrypt user data
  encryptUserData(userData) {
    const key = process.env.DOCUMENT_ENCRYPTION_KEY || 'encryption_key_2024';
    return crypto.AES.encrypt(JSON.stringify(userData), key).toString();
  }

  // Encrypt document data
  encryptDocumentData(documentData) {
    const key = process.env.DOCUMENT_ENCRYPTION_KEY || 'encryption_key_2024';
    return crypto.AES.encrypt(JSON.stringify(documentData), key).toString();
  }

  // Validate blockchain integrity
  isChainValid() {
    for (let i = 1; i < this.chain.length; i++) {
      const currentBlock = this.chain[i];
      const previousBlock = this.chain[i - 1];

      if (currentBlock.hash !== currentBlock.calculateHash()) {
        console.log(`❌ Invalid hash at block ${i}`);
        return false;
      }

      if (currentBlock.previousHash !== previousBlock.hash) {
        console.log(`❌ Invalid previous hash at block ${i}`);
        return false;
      }
    }

    console.log('✅ Blockchain is valid');
    return true;
  }

  // Get blockchain statistics
  getStats() {
    return {
      totalBlocks: this.chain.length,
      totalUsers: this.userIdentities.size,
      totalDocuments: this.documentRegistry.size,
      difficulty: this.difficulty,
      lastBlockHash: this.getLatestBlock().hash,
      isValid: this.isChainValid()
    };
  }

  // Print blockchain summary
  printChain() {
    console.log('\n🔗 VaidhID Blockchain Summary:');
    console.log('================================');
    
    this.chain.forEach((block, index) => {
      console.log(`Block ${index}:`);
      console.log(`  Hash: ${block.hash}`);
      console.log(`  Previous Hash: ${block.previousHash}`);
      console.log(`  Timestamp: ${new Date(block.timestamp).toLocaleString()}`);
      console.log(`  Type: ${block.data.type}`);
      console.log(`  Nonce: ${block.nonce}`);
      console.log('---');
    });

    const stats = this.getStats();
    console.log('\n📊 Statistics:');
    console.log(`  Total Blocks: ${stats.totalBlocks}`);
    console.log(`  Total Users: ${stats.totalUsers}`);
    console.log(`  Total Documents: ${stats.totalDocuments}`);
    console.log(`  Chain Valid: ${stats.isValid}`);
  }
}

module.exports = { VaidhIDBlockchain, Block };
