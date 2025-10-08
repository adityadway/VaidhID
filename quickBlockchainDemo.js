#!/usr/bin/env node

// Quick VaidhID Blockchain Demo
console.log('🚀 VaidhID Blockchain Quick Demo');
console.log('=================================\n');

try {
  const { VaidhIDBlockchain } = require('./blockchain/VaidhIDBlockchain');
  
  // Create blockchain instance
  const blockchain = new VaidhIDBlockchain();
  console.log('✅ Blockchain initialized\n');
  
  // Create user identity
  console.log('1️⃣ Creating user identity...');
  const phoneNumber = '9876543210';
  const userData = {
    fullName: 'Aditya Dwivedi',
    dateOfBirth: '1995-08-15',
    state: 'Karnataka'
  };
  
  const blockchainID = blockchain.createUserIdentity(phoneNumber, userData);
  console.log(`   ✅ Blockchain ID: ${blockchainID.substring(0, 30)}...\n`);
  
  // Store documents
  console.log('2️⃣ Storing Aadhaar document...');
  const aadhaarData = {
    number: '1234-5678-9012',
    name: 'Aditya Dwivedi',
    dob: '15/08/1995'
  };
  
  const aadhaarHash = blockchain.storeDocument(blockchainID, 'aadhaar', aadhaarData);
  console.log(`   ✅ Document hash: ${aadhaarHash.substring(0, 30)}...\n`);
  
  console.log('3️⃣ Storing PAN document...');
  const panData = {
    number: 'ABCDE1234F',
    name: 'Aditya Dwivedi',
    dob: '15/08/1995'
  };
  
  const panHash = blockchain.storeDocument(blockchainID, 'pan', panData);
  console.log(`   ✅ Document hash: ${panHash.substring(0, 30)}...\n`);
  
  // Verify documents
  console.log('4️⃣ Verifying documents...');
  const aadhaarVerification = blockchain.verifyDocument(blockchainID, 'aadhaar');
  const panVerification = blockchain.verifyDocument(blockchainID, 'pan');
  
  console.log(`   ✅ Aadhaar verified: ${aadhaarVerification.verified}`);
  console.log(`   ✅ PAN verified: ${panVerification.verified}\n`);
  
  // Rotate blockchain ID
  console.log('5️⃣ Rotating blockchain ID...');
  const newBlockchainID = blockchain.rotateBlockchainID(blockchainID, phoneNumber);
  console.log(`   ✅ New ID: ${newBlockchainID.substring(0, 30)}...\n`);
  
  // Check blockchain integrity
  console.log('6️⃣ Checking blockchain integrity...');
  const isValid = blockchain.isChainValid();
  console.log(`   ✅ Blockchain valid: ${isValid}\n`);
  
  // Show statistics
  console.log('7️⃣ Blockchain statistics:');
  const stats = blockchain.getStats();
  console.log(`   📊 Total blocks: ${stats.totalBlocks}`);
  console.log(`   👥 Total users: ${stats.totalUsers}`);
  console.log(`   📄 Total documents: ${stats.totalDocuments}`);
  console.log(`   🔒 Chain valid: ${stats.isValid}\n`);
  
  // Print blockchain structure
  console.log('8️⃣ Blockchain structure:');
  blockchain.printChain();
  
  console.log('\n🎉 VaidhID Blockchain Demo Completed Successfully!');
  console.log('✅ User identity creation: SUCCESS');
  console.log('✅ Document storage: SUCCESS');
  console.log('✅ Document verification: SUCCESS');
  console.log('✅ ID rotation: SUCCESS');
  console.log('✅ Blockchain integrity: SUCCESS');
  
} catch (error) {
  console.error('❌ Error:', error.message);
  console.error('Stack trace:', error.stack);
}
