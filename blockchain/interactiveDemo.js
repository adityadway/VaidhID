const { getBlockchainService } = require('./BlockchainService');
const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

const blockchainService = getBlockchainService();

console.log('🔗 VaidhID Blockchain Interactive Demo');
console.log('=====================================\n');

let currentUser = null;

function showMenu() {
  console.log('\n📋 Available Commands:');
  console.log('1. Create User Identity');
  console.log('2. Store Document');
  console.log('3. Verify Document (as Authority)');
  console.log('4. Rotate Blockchain ID');
  console.log('5. Check Blockchain Stats');
  console.log('6. Validate Blockchain Integrity');
  console.log('7. Run Full Demo');
  console.log('8. Exit');
  console.log('\nEnter command number: ');
}

async function createUserIdentity() {
  return new Promise((resolve) => {
    rl.question('Enter phone number (10 digits): ', async (phone) => {
      rl.question('Enter full name: ', async (name) => {
        const userData = {
          phoneNumber: phone,
          fullName: name,
          registrationTime: new Date().toISOString()
        };

        const result = await blockchainService.createUserIdentity(userData);
        
        if (result.success) {
          currentUser = {
            phone,
            name,
            blockchainID: result.blockchainID
          };
          console.log(`✅ Success! Blockchain ID: ${result.blockchainID.substring(0, 20)}...`);
        } else {
          console.log(`❌ Error: ${result.message}`);
        }
        resolve();
      });
    });
  });
}

async function storeDocument() {
  if (!currentUser) {
    console.log('❌ Please create a user identity first');
    return;
  }

  return new Promise((resolve) => {
    console.log('\nDocument Types:');
    console.log('1. Aadhaar');
    console.log('2. PAN');
    console.log('3. Driving License');
    
    rl.question('Select document type (1-3): ', async (choice) => {
      let documentType, documentData;
      
      switch (choice) {
        case '1':
          documentType = 'aadhaar';
          documentData = {
            aadhaarNumber: '1234-5678-9012',
            name: currentUser.name,
            dob: '15/08/1995',
            address: 'Demo Address'
          };
          break;
        case '2':
          documentType = 'pan';
          documentData = {
            panNumber: 'ABCDE1234F',
            name: currentUser.name,
            dob: '15/08/1995'
          };
          break;
        case '3':
          documentType = 'driving_license';
          documentData = {
            licenseNumber: 'KA1420110012345',
            name: currentUser.name,
            vehicleClass: 'LMV'
          };
          break;
        default:
          console.log('Invalid choice');
          resolve();
          return;
      }

      const result = await blockchainService.storeDocument(
        currentUser.blockchainID,
        documentType,
        documentData
      );

      if (result.success) {
        console.log(`✅ ${documentType} stored! Hash: ${result.documentHash.substring(0, 20)}...`);
      } else {
        console.log(`❌ Error: ${result.message}`);
      }
      resolve();
    });
  });
}

async function verifyDocument() {
  if (!currentUser) {
    console.log('❌ Please create a user identity first');
    return;
  }

  return new Promise((resolve) => {
    console.log('\nAuthority Types:');
    console.log('1. Police');
    console.log('2. Income Tax');
    console.log('3. Health Department');
    console.log('4. Transport Department');
    
    rl.question('Select authority (1-4): ', (authChoice) => {
      console.log('\nDocument Types:');
      console.log('1. Aadhaar');
      console.log('2. PAN');
      console.log('3. Driving License');
      
      rl.question('Select document to verify (1-3): ', async (docChoice) => {
        const authorities = ['police', 'income_tax', 'health', 'transport'];
        const documents = ['aadhaar', 'pan', 'driving_license'];
        
        const authority = authorities[parseInt(authChoice) - 1];
        const documentType = documents[parseInt(docChoice) - 1];
        
        if (!authority || !documentType) {
          console.log('Invalid choice');
          resolve();
          return;
        }

        const result = await blockchainService.verifyDocumentForAuthority(
          currentUser.blockchainID,
          documentType,
          authority
        );

        console.log(`\n🏛️  ${authority.toUpperCase()} VERIFICATION RESULT:`);
        console.log(`Document: ${documentType}`);
        console.log(`Status: ${result.verified ? '✅ VERIFIED' : '❌ INVALID'}`);
        console.log(`Authority Level: ${result.data?.authorityLevel || 'N/A'}`);
        console.log(`Personal Data Exposed: ${result.data?.personalDataVisible ? '⚠️  YES' : '✅ NO'}`);
        console.log(`Data Access: ${result.data?.dataExposed || 'VERIFICATION_ONLY'}`);
        
        resolve();
      });
    });
  });
}

async function rotateID() {
  if (!currentUser) {
    console.log('❌ Please create a user identity first');
    return;
  }

  const result = await blockchainService.rotateBlockchainID(
    currentUser.blockchainID,
    currentUser.phone
  );

  if (result.success) {
    console.log('🔄 Blockchain ID Rotated Successfully!');
    console.log(`Old ID: ${result.oldBlockchainID.substring(0, 20)}...`);
    console.log(`New ID: ${result.newBlockchainID.substring(0, 20)}...`);
    currentUser.blockchainID = result.newBlockchainID;
  } else {
    console.log(`❌ Error: ${result.message}`);
  }
}

async function showStats() {
  const result = await blockchainService.getBlockchainStats();
  
  if (result.success) {
    console.log('\n📊 Blockchain Statistics:');
    console.log(`Total Blocks: ${result.stats.totalBlocks}`);
    console.log(`Total Users: ${result.stats.totalUsers}`);
    console.log(`Total Documents: ${result.stats.totalDocuments}`);
    console.log(`Network Status: ${result.stats.networkStatus}`);
    console.log(`Security Level: ${result.stats.securityLevel}`);
    console.log(`Last Update: ${new Date(result.stats.lastUpdate).toLocaleString()}`);
  } else {
    console.log(`❌ Error: ${result.message}`);
  }
}

async function validateIntegrity() {
  const result = await blockchainService.validateIntegrity();
  
  console.log('\n🔍 Blockchain Integrity Check:');
  console.log(`Status: ${result.valid ? '✅ VALID' : '❌ COMPROMISED'}`);
  console.log(`Checked at: ${new Date(result.timestamp).toLocaleString()}`);
  console.log(`Message: ${result.message}`);
}

async function runFullDemo() {
  console.log('\n🚀 Running Full VaidhID Demo...\n');
  
  // Create user
  const userData = {
    phoneNumber: '9876543210',
    fullName: 'Demo User',
    registrationTime: new Date().toISOString()
  };
  
  console.log('1️⃣ Creating user identity...');
  const userResult = await blockchainService.createUserIdentity(userData);
  currentUser = {
    phone: userData.phoneNumber,
    name: userData.fullName,
    blockchainID: userResult.blockchainID
  };
  console.log(`✅ User created: ${userResult.blockchainID.substring(0, 20)}...`);
  
  // Store documents
  console.log('\n2️⃣ Storing documents...');
  const documents = [
    { type: 'aadhaar', data: { aadhaarNumber: '1234-5678-9012', name: 'Demo User' }},
    { type: 'pan', data: { panNumber: 'ABCDE1234F', name: 'Demo User' }},
    { type: 'driving_license', data: { licenseNumber: 'KA123456789', name: 'Demo User' }}
  ];
  
  for (const doc of documents) {
    const result = await blockchainService.storeDocument(
      currentUser.blockchainID,
      doc.type,
      doc.data
    );
    console.log(`✅ ${doc.type} stored: ${result.documentHash.substring(0, 20)}...`);
  }
  
  // Verify documents
  console.log('\n3️⃣ Authority verifications...');
  const verifications = [
    { authority: 'police', document: 'driving_license' },
    { authority: 'income_tax', document: 'pan' },
    { authority: 'health', document: 'aadhaar' }
  ];
  
  for (const verification of verifications) {
    const result = await blockchainService.verifyDocumentForAuthority(
      currentUser.blockchainID,
      verification.document,
      verification.authority
    );
    console.log(`✅ ${verification.authority} verified ${verification.document}: ${result.verified ? 'VALID' : 'INVALID'}`);
  }
  
  // Rotate ID
  console.log('\n4️⃣ Rotating blockchain ID...');
  const rotateResult = await blockchainService.rotateBlockchainID(
    currentUser.blockchainID,
    currentUser.phone
  );
  console.log(`✅ ID rotated: ${rotateResult.newBlockchainID.substring(0, 20)}...`);
  
  // Show stats
  console.log('\n5️⃣ Final statistics...');
  const statsResult = await blockchainService.getBlockchainStats();
  console.log(`📊 Blocks: ${statsResult.stats.totalBlocks}, Users: ${statsResult.stats.totalUsers}, Documents: ${statsResult.stats.totalDocuments}`);
  
  console.log('\n✅ Full demo completed successfully!');
}

async function handleCommand(command) {
  switch (command) {
    case '1':
      await createUserIdentity();
      break;
    case '2':
      await storeDocument();
      break;
    case '3':
      await verifyDocument();
      break;
    case '4':
      await rotateID();
      break;
    case '5':
      await showStats();
      break;
    case '6':
      await validateIntegrity();
      break;
    case '7':
      await runFullDemo();
      break;
    case '8':
      console.log('👋 Goodbye!');
      rl.close();
      return false;
    default:
      console.log('Invalid command');
  }
  return true;
}

async function main() {
  showMenu();
  
  rl.on('line', async (input) => {
    const shouldContinue = await handleCommand(input.trim());
    if (shouldContinue) {
      showMenu();
    }
  });
}

main();
