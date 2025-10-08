const express = require('express');
const { getBlockchainService } = require('../../blockchain/BlockchainService');

const router = express.Router();
const blockchainService = getBlockchainService();

// POST /api/blockchain/create-identity
router.post('/create-identity', async (req, res) => {
  try {
    const { phoneNumber, fullName, userData } = req.body;
    
    if (!phoneNumber || !fullName) {
      return res.status(400).json({
        error: 'Missing required fields',
        message: 'Phone number and full name are required'
      });
    }

    const result = await blockchainService.createUserIdentity({
      phoneNumber,
      fullName,
      ...userData
    });

    if (result.success) {
      res.json({
        success: true,
        blockchainID: result.blockchainID,
        message: result.message
      });
    } else {
      res.status(500).json({
        error: 'Blockchain operation failed',
        message: result.message
      });
    }
  } catch (error) {
    console.error('Create identity error:', error);
    res.status(500).json({
      error: 'Internal server error',
      message: 'Failed to create blockchain identity'
    });
  }
});

// POST /api/blockchain/store-document
router.post('/store-document', async (req, res) => {
  try {
    const { blockchainID, documentType, documentData } = req.body;
    
    if (!blockchainID || !documentType || !documentData) {
      return res.status(400).json({
        error: 'Missing required fields',
        message: 'Blockchain ID, document type, and document data are required'
      });
    }

    const result = await blockchainService.storeDocument(
      blockchainID,
      documentType,
      documentData
    );

    if (result.success) {
      res.json({
        success: true,
        documentHash: result.documentHash,
        documentType: result.documentType,
        message: result.message
      });
    } else {
      res.status(500).json({
        error: 'Document storage failed',
        message: result.message
      });
    }
  } catch (error) {
    console.error('Store document error:', error);
    res.status(500).json({
      error: 'Internal server error',
      message: 'Failed to store document on blockchain'
    });
  }
});

// POST /api/blockchain/verify-document
router.post('/verify-document', async (req, res) => {
  try {
    const { blockchainID, documentType, authorityType } = req.body;
    
    if (!blockchainID || !documentType || !authorityType) {
      return res.status(400).json({
        error: 'Missing required fields',
        message: 'Blockchain ID, document type, and authority type are required'
      });
    }

    const result = await blockchainService.verifyDocumentForAuthority(
      blockchainID,
      documentType,
      authorityType
    );

    res.json({
      success: result.success,
      verified: result.verified,
      authority: result.authority,
      documentType: result.documentType,
      timestamp: result.timestamp,
      data: result.data,
      message: result.message
    });
  } catch (error) {
    console.error('Verify document error:', error);
    res.status(500).json({
      error: 'Internal server error',
      message: 'Failed to verify document'
    });
  }
});

// POST /api/blockchain/rotate-id
router.post('/rotate-id', async (req, res) => {
  try {
    const { currentBlockchainID, phoneNumber } = req.body;
    
    if (!currentBlockchainID || !phoneNumber) {
      return res.status(400).json({
        error: 'Missing required fields',
        message: 'Current blockchain ID and phone number are required'
      });
    }

    const result = await blockchainService.rotateBlockchainID(
      currentBlockchainID,
      phoneNumber
    );

    if (result.success) {
      res.json({
        success: true,
        oldBlockchainID: result.oldBlockchainID,
        newBlockchainID: result.newBlockchainID,
        rotatedAt: result.rotatedAt,
        message: result.message
      });
    } else {
      res.status(500).json({
        error: 'ID rotation failed',
        message: result.message
      });
    }
  } catch (error) {
    console.error('Rotate ID error:', error);
    res.status(500).json({
      error: 'Internal server error',
      message: 'Failed to rotate blockchain ID'
    });
  }
});

// GET /api/blockchain/stats
router.get('/stats', async (req, res) => {
  try {
    const result = await blockchainService.getBlockchainStats();
    
    if (result.success) {
      res.json({
        success: true,
        stats: result.stats
      });
    } else {
      res.status(500).json({
        error: 'Stats retrieval failed',
        message: result.message
      });
    }
  } catch (error) {
    console.error('Get stats error:', error);
    res.status(500).json({
      error: 'Internal server error',
      message: 'Failed to get blockchain statistics'
    });
  }
});

// GET /api/blockchain/validate
router.get('/validate', async (req, res) => {
  try {
    const result = await blockchainService.validateIntegrity();
    
    res.json({
      success: result.success,
      valid: result.valid,
      timestamp: result.timestamp,
      message: result.message
    });
  } catch (error) {
    console.error('Validate blockchain error:', error);
    res.status(500).json({
      error: 'Internal server error',
      message: 'Failed to validate blockchain integrity'
    });
  }
});

// GET /api/blockchain/audit/:blockchainID
router.get('/audit/:blockchainID', async (req, res) => {
  try {
    const { blockchainID } = req.params;
    
    if (!blockchainID) {
      return res.status(400).json({
        error: 'Missing blockchain ID',
        message: 'Blockchain ID is required'
      });
    }

    const result = await blockchainService.getAuditTrail(blockchainID);
    
    if (result.success) {
      res.json({
        success: true,
        auditTrail: result.auditTrail
      });
    } else {
      res.status(500).json({
        error: 'Audit trail retrieval failed',
        message: result.message
      });
    }
  } catch (error) {
    console.error('Get audit trail error:', error);
    res.status(500).json({
      error: 'Internal server error',
      message: 'Failed to get audit trail'
    });
  }
});

// GET /api/blockchain/health
router.get('/health', async (req, res) => {
  try {
    const stats = await blockchainService.getBlockchainStats();
    const integrity = await blockchainService.validateIntegrity();
    
    res.json({
      status: 'healthy',
      blockchain: {
        initialized: true,
        totalBlocks: stats.stats?.totalBlocks || 0,
        totalUsers: stats.stats?.totalUsers || 0,
        totalDocuments: stats.stats?.totalDocuments || 0,
        valid: integrity.valid,
        lastUpdate: new Date().toISOString()
      },
      features: {
        userIdentity: true,
        documentStorage: true,
        documentVerification: true,
        idRotation: true,
        auditTrail: true,
        authorityAccess: true
      }
    });
  } catch (error) {
    console.error('Blockchain health check error:', error);
    res.status(500).json({
      status: 'unhealthy',
      error: error.message
    });
  }
});

module.exports = router;
