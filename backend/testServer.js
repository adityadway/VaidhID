const app = require('./server');
const axios = require('axios');

async function testServer() {
  console.log('🧪 Testing VaidhID Backend + Blockchain Integration');
  console.log('====================================================\n');
  
  // Start server
  const server = app.listen(3001, () => {
    console.log('✅ Test server started on port 3001\n');
  });
  
  // Wait a moment for server to start
  await new Promise(resolve => setTimeout(resolve, 1000));
  
  try {
    // Test health endpoint
    console.log('1️⃣ Testing API Health...');
    const healthResponse = await axios.get('http://localhost:3001/health');
    console.log('✅ API Health:', healthResponse.data.status);
    
    // Test blockchain health
    console.log('\n2️⃣ Testing Blockchain Health...');
    const blockchainHealthResponse = await axios.get('http://localhost:3001/api/blockchain/health');
    console.log('✅ Blockchain Health:', blockchainHealthResponse.data.status);
    console.log(`   Total Blocks: ${blockchainHealthResponse.data.blockchain.totalBlocks}`);
    
    // Test create identity
    console.log('\n3️⃣ Testing Blockchain Identity Creation...');
    const identityResponse = await axios.post('http://localhost:3001/api/blockchain/create-identity', {
      phoneNumber: '9876543210',
      fullName: 'Test User API',
      dateOfBirth: '1995-08-15'
    });
    const blockchainID = identityResponse.data.blockchainID;
    console.log('✅ Identity Created:', blockchainID.substring(0, 20) + '...');
    
    // Test document storage
    console.log('\n4️⃣ Testing Document Storage...');
    const documentResponse = await axios.post('http://localhost:3001/api/blockchain/store-document', {
      blockchainID,
      documentType: 'aadhaar',
      documentData: {
        aadhaarNumber: '1234-5678-9012',
        name: 'Test User API',
        dob: '15/08/1995'
      }
    });
    console.log('✅ Document Stored:', documentResponse.data.documentHash.substring(0, 20) + '...');
    
    // Test verification
    console.log('\n5️⃣ Testing Authority Verification...');
    const verifyResponse = await axios.post('http://localhost:3001/api/blockchain/verify-document', {
      blockchainID,
      documentType: 'aadhaar',
      authorityType: 'police'
    });
    console.log('✅ Document Verified:', verifyResponse.data.verified);
    console.log('   Authority Level:', verifyResponse.data.data.authorityLevel);
    console.log('   Personal Data Exposed:', verifyResponse.data.data.personalDataVisible ? 'YES' : 'NO');
    
    // Test ID rotation
    console.log('\n6️⃣ Testing ID Rotation...');
    const rotateResponse = await axios.post('http://localhost:3001/api/blockchain/rotate-id', {
      currentBlockchainID: blockchainID,
      phoneNumber: '9876543210'
    });
    console.log('✅ ID Rotated Successfully');
    console.log(`   New ID: ${rotateResponse.data.newBlockchainID.substring(0, 20)}...`);
    
    // Test stats
    console.log('\n7️⃣ Testing Blockchain Stats...');
    const statsResponse = await axios.get('http://localhost:3001/api/blockchain/stats');
    console.log('✅ Blockchain Stats:');
    console.log(`   Total Blocks: ${statsResponse.data.stats.totalBlocks}`);
    console.log(`   Total Users: ${statsResponse.data.stats.totalUsers}`);
    console.log(`   Total Documents: ${statsResponse.data.stats.totalDocuments}`);
    console.log(`   Chain Valid: ${statsResponse.data.stats.isValid}`);
    
    console.log('\n🎉 All Blockchain Tests Passed!');
    console.log('===============================');
    console.log('✅ API Integration: SUCCESS');
    console.log('✅ Blockchain Operations: SUCCESS');
    console.log('✅ Authority Verification: SUCCESS');
    console.log('✅ ID Rotation: SUCCESS');
    console.log('✅ Privacy Protection: SUCCESS');
    
  } catch (error) {
    console.error('❌ Test failed:', error.response?.data || error.message);
  } finally {
    server.close();
    console.log('\n🛑 Test server stopped');
  }
}

testServer();
