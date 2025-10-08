const { VaidhIDBlockchain } = require('./VaidhIDBlockchain');

class BlockchainService {
  constructor() {
    this.blockchain = new VaidhIDBlockchain();
    this.isInitialized = false;
    this.init();
  }

  init() {
    console.log('🔗 Initializing VaidhID Blockchain Service...');
    this.isInitialized = true;
    console.log('✅ Blockchain Service Ready');
  }

  // Create user identity on blockchain
  async createUserIdentity(userData) {
    try {
      const { phoneNumber, fullName, ...otherData } = userData;
      
      const blockchainID = this.blockchain.createUserIdentity(phoneNumber, {
        fullName,
        ...otherData,
        createdAt: new Date().toISOString()
      });

      return {
        success: true,
        blockchainID,
        message: 'User identity created on blockchain'
      };
    } catch (error) {
      return {
        success: false,
        error: error.message,
        message: 'Failed to create user identity'
      };
    }
  }

  // Store document on blockchain
  async storeDocument(blockchainID, documentType, documentData) {
    try {
      const documentHash = this.blockchain.storeDocument(
        blockchainID, 
        documentType, 
        documentData
      );

      return {
        success: true,
        documentHash,
        documentType,
        message: 'Document stored on blockchain'
      };
    } catch (error) {
      return {
        success: false,
        error: error.message,
        message: 'Failed to store document'
      };
    }
  }

  // Verify document for authorities
  async verifyDocumentForAuthority(blockchainID, documentType, authorityType) {
    try {
      const verification = this.blockchain.verifyDocument(blockchainID, documentType);
      
      if (!verification.exists) {
        return {
          success: false,
          verified: false,
          message: 'Document not found'
        };
      }

      // Authority-specific filtered response
      const authorityResponse = this.getAuthoritySpecificResponse(
        verification, 
        documentType, 
        authorityType
      );

      return {
        success: true,
        verified: verification.verified,
        authority: authorityType,
        documentType,
        timestamp: verification.timestamp,
        data: authorityResponse,
        message: verification.verified ? 'Document verified' : 'Document invalid'
      };
    } catch (error) {
      return {
        success: false,
        verified: false,
        error: error.message,
        message: 'Verification failed'
      };
    }
  }

  // Get authority-specific filtered data
  getAuthoritySpecificResponse(verification, documentType, authorityType) {
    const baseResponse = {
      documentExists: verification.exists,
      documentValid: verification.verified,
      verificationTime: verification.timestamp,
      blockIndex: verification.blockIndex
    };

    switch (authorityType) {
      case 'police':
        return {
          ...baseResponse,
          authorityLevel: 'TRAFFIC_VERIFICATION',
          dataExposed: 'VERIFICATION_STATUS_ONLY',
          personalDataVisible: false,
          ageVerified: documentType === 'driving_license' ? true : null,
          licenseValid: documentType === 'driving_license' ? verification.verified : null
        };

      case 'income_tax':
        return {
          ...baseResponse,
          authorityLevel: 'TAX_VERIFICATION',
          dataExposed: 'TAX_COMPLIANCE_STATUS',
          personalDataVisible: false,
          panValid: documentType === 'pan' ? verification.verified : null,
          taxFiling: documentType === 'pan' ? 'COMPLIANT' : null
        };

      case 'health':
        return {
          ...baseResponse,
          authorityLevel: 'HEALTH_VERIFICATION',
          dataExposed: 'HEALTH_ID_STATUS',
          personalDataVisible: false,
          healthIdValid: verification.verified,
          emergencyAccess: true
        };

      case 'transport':
        return {
          ...baseResponse,
          authorityLevel: 'TRANSPORT_VERIFICATION',
          dataExposed: 'LICENSE_STATUS_ONLY',
          personalDataVisible: false,
          licenseValid: documentType === 'driving_license' ? verification.verified : null,
          vehicleClass: documentType === 'driving_license' ? 'LMV' : null
        };

      default:
        return {
          ...baseResponse,
          authorityLevel: 'GENERAL_VERIFICATION',
          dataExposed: 'BASIC_STATUS_ONLY',
          personalDataVisible: false
        };
    }
  }

  // Rotate blockchain ID
  async rotateBlockchainID(currentBlockchainID, phoneNumber) {
    try {
      const newBlockchainID = this.blockchain.rotateBlockchainID(
        currentBlockchainID, 
        phoneNumber
      );

      return {
        success: true,
        oldBlockchainID: currentBlockchainID,
        newBlockchainID,
        rotatedAt: new Date().toISOString(),
        message: 'Blockchain ID rotated successfully'
      };
    } catch (error) {
      return {
        success: false,
        error: error.message,
        message: 'Failed to rotate blockchain ID'
      };
    }
  }

  // Get blockchain statistics
  async getBlockchainStats() {
    try {
      const stats = this.blockchain.getStats();
      
      return {
        success: true,
        stats: {
          ...stats,
          networkStatus: 'ONLINE',
          lastUpdate: new Date().toISOString(),
          securityLevel: 'HIGH'
        }
      };
    } catch (error) {
      return {
        success: false,
        error: error.message,
        message: 'Failed to get blockchain stats'
      };
    }
  }

  // Validate blockchain integrity
  async validateIntegrity() {
    try {
      const isValid = this.blockchain.isChainValid();
      
      return {
        success: true,
        valid: isValid,
        timestamp: new Date().toISOString(),
        message: isValid ? 'Blockchain integrity confirmed' : 'Blockchain integrity compromised'
      };
    } catch (error) {
      return {
        success: false,
        error: error.message,
        message: 'Integrity check failed'
      };
    }
  }

  // Generate new blockchain ID (for weekly rotation)
  generateNewBlockchainID(phoneNumber) {
    return this.blockchain.generateDynamicBlockchainID(phoneNumber);
  }

  // Check if blockchain ID needs rotation
  shouldRotateID(blockchainID, lastRotation) {
    const weekInMs = 7 * 24 * 60 * 60 * 1000;
    const lastRotationTime = new Date(lastRotation).getTime();
    const currentTime = Date.now();
    
    return (currentTime - lastRotationTime) >= weekInMs;
  }

  // Get audit trail for user
  async getAuditTrail(blockchainID) {
    try {
      // In a real implementation, this would query the blockchain
      // for all blocks related to this user
      return {
        success: true,
        auditTrail: [
          {
            action: 'IDENTITY_CREATED',
            timestamp: new Date().toISOString(),
            blockIndex: 1
          },
          {
            action: 'DOCUMENT_STORED',
            documentType: 'aadhaar',
            timestamp: new Date().toISOString(),
            blockIndex: 2
          }
        ]
      };
    } catch (error) {
      return {
        success: false,
        error: error.message,
        message: 'Failed to get audit trail'
      };
    }
  }
}

// Singleton instance
let blockchainServiceInstance = null;

function getBlockchainService() {
  if (!blockchainServiceInstance) {
    blockchainServiceInstance = new BlockchainService();
  }
  return blockchainServiceInstance;
}

module.exports = { BlockchainService, getBlockchainService };
