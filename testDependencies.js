// Simple test to check Node.js and dependencies
console.log('Testing Node.js...');
console.log('Node version:', process.version);
console.log('Current directory:', process.cwd());

try {
  const crypto = require('crypto-js');
  console.log('✅ crypto-js loaded');
  
  const { v4: uuidv4 } = require('uuid');
  console.log('✅ uuid loaded');
  
  // Test basic crypto functionality
  const hash = crypto.SHA256('test').toString();
  console.log('✅ SHA256 hash test:', hash.substring(0, 20) + '...');
  
  const uuid = uuidv4();
  console.log('✅ UUID test:', uuid);
  
  console.log('\n🎉 All dependencies working correctly!');
  
} catch (error) {
  console.error('❌ Error:', error.message);
}
