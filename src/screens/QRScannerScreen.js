import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Alert,
  Dimensions
} from 'react-native';
import QRCode from 'react-native-qrcode-svg';

const QRScannerScreen = ({ navigation }) => {
  const [qrData, setQrData] = useState('');
  const [selectedDocument, setSelectedDocument] = useState('aadhaar');

  const documents = [
    { id: 'aadhaar', name: 'Aadhaar Card', icon: '🆔' },
    { id: 'pan', name: 'PAN Card', icon: '💳' },
    { id: 'license', name: 'Driving License', icon: '🚗' },
    { id: 'passport', name: 'Passport', icon: '📔' }
  ];

  const generateQR = () => {
    const mockData = {
      documentType: selectedDocument,
      blockchainID: 'BC123456789',
      timestamp: Date.now(),
      userID: 'USER123',
      verificationLevel: 'standard'
    };
    
    const qrString = JSON.stringify(mockData);
    setQrData(qrString);
    
    Alert.alert(
      'QR Code Generated',
      'Show this QR code to the authority for verification. It will expire in 5 minutes.',
      [{ text: 'OK' }]
    );
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Generate Verification QR</Text>
      
      <Text style={styles.subtitle}>Select document to verify:</Text>
      
      <View style={styles.documentGrid}>
        {documents.map((doc) => (
          <TouchableOpacity
            key={doc.id}
            style={[
              styles.documentOption,
              selectedDocument === doc.id && styles.selectedDocument
            ]}
            onPress={() => setSelectedDocument(doc.id)}
          >
            <Text style={styles.documentIcon}>{doc.icon}</Text>
            <Text style={styles.documentText}>{doc.name}</Text>
          </TouchableOpacity>
        ))}
      </View>

      {qrData ? (
        <View style={styles.qrContainer}>
          <Text style={styles.qrTitle}>Show this QR to Authority</Text>
          <View style={styles.qrCodeWrapper}>
            <QRCode
              value={qrData}
              size={200}
              backgroundColor="white"
              color="black"
            />
          </View>
          <Text style={styles.qrExpiry}>⏰ Expires in 4:32</Text>
          
          <TouchableOpacity 
            style={styles.regenerateButton}
            onPress={generateQR}
          >
            <Text style={styles.regenerateText}>🔄 Regenerate QR</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <View style={styles.emptyState}>
          <Text style={styles.emptyIcon}>📱</Text>
          <Text style={styles.emptyText}>No QR code generated yet</Text>
          <Text style={styles.emptySubtext}>
            Select a document and tap generate to create a verification QR code
          </Text>
        </View>
      )}

      <TouchableOpacity
        style={styles.generateButton}
        onPress={generateQR}
      >
        <Text style={styles.generateButtonText}>Generate QR Code</Text>
      </TouchableOpacity>

      <View style={styles.infoBox}>
        <Text style={styles.infoTitle}>🔒 Security Features</Text>
        <Text style={styles.infoText}>• QR expires in 5 minutes</Text>
        <Text style={styles.infoText}>• Contains no personal data</Text>
        <Text style={styles.infoText}>• Authorities see only verification status</Text>
        <Text style={styles.infoText}>• All scans are logged for audit</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
    paddingHorizontal: 20,
    paddingTop: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    textAlign: 'center',
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    marginBottom: 20,
  },
  documentGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: 30,
  },
  documentOption: {
    width: '48%',
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginBottom: 10,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  selectedDocument: {
    borderColor: '#2E8B57',
    backgroundColor: '#e8f5e8',
  },
  documentIcon: {
    fontSize: 30,
    marginBottom: 8,
  },
  documentText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
    textAlign: 'center',
  },
  qrContainer: {
    alignItems: 'center',
    marginBottom: 20,
  },
  qrTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 15,
  },
  qrCodeWrapper: {
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 15,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  qrExpiry: {
    fontSize: 14,
    color: '#ff6b6b',
    marginTop: 10,
    fontWeight: '600',
  },
  regenerateButton: {
    marginTop: 10,
    padding: 8,
  },
  regenerateText: {
    color: '#2E8B57',
    fontSize: 14,
    fontWeight: '600',
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: 40,
  },
  emptyIcon: {
    fontSize: 50,
    marginBottom: 15,
  },
  emptyText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#666',
    marginBottom: 8,
  },
  emptySubtext: {
    fontSize: 14,
    color: '#999',
    textAlign: 'center',
    lineHeight: 20,
  },
  generateButton: {
    backgroundColor: '#2E8B57',
    paddingVertical: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginBottom: 20,
  },
  generateButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  infoBox: {
    backgroundColor: '#e8f4f8',
    padding: 15,
    borderRadius: 10,
    marginBottom: 20,
  },
  infoTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#2E8B57',
    marginBottom: 8,
  },
  infoText: {
    fontSize: 14,
    color: '#2E8B57',
    marginBottom: 3,
  },
});

export default QRScannerScreen;
