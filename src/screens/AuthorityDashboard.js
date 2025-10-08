import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Alert,
  TextInput,
  ScrollView
} from 'react-native';

const AuthorityDashboard = ({ navigation }) => {
  const [authorityType, setAuthorityType] = useState('');
  const [badgeNumber, setBadgeNumber] = useState('');
  const [scannedData, setScannedData] = useState(null);

  const authorities = [
    { id: 'police', name: 'Police Department', icon: '👮', color: '#1e40af' },
    { id: 'income_tax', name: 'Income Tax Department', icon: '💼', color: '#059669' },
    { id: 'health', name: 'Health Department', icon: '🏥', color: '#dc2626' },
    { id: 'transport', name: 'Transport Department', icon: '🚗', color: '#ea580c' }
  ];

  const mockScanQR = () => {
    if (!authorityType || !badgeNumber) {
      Alert.alert('Required', 'Please select authority type and enter badge number');
      return;
    }

    // Mock QR scan result
    const mockResult = {
      verified: true,
      documentType: 'aadhaar',
      timestamp: new Date().toISOString(),
      userAge: '25-30', // Age bracket instead of exact age
      gender: 'M',
      state: 'Karnataka',
      // No personal details like name, address, phone number
    };

    setScannedData(mockResult);
    Alert.alert('QR Scanned', 'Citizen verification completed successfully');
  };

  const getAuthoritySpecificData = () => {
    if (!scannedData) return null;

    switch (authorityType) {
      case 'police':
        return {
          title: 'Police Verification Result',
          data: [
            { label: 'Document Status', value: scannedData.verified ? 'Valid' : 'Invalid', color: scannedData.verified ? '#059669' : '#dc2626' },
            { label: 'Age Group', value: scannedData.userAge },
            { label: 'Gender', value: scannedData.gender },
            { label: 'State', value: scannedData.state },
            { label: 'Verification Time', value: new Date(scannedData.timestamp).toLocaleString() }
          ]
        };
      case 'income_tax':
        return {
          title: 'Tax Department Verification',
          data: [
            { label: 'PAN Status', value: 'Active' },
            { label: 'Tax Filing Status', value: 'Compliant' },
            { label: 'Income Bracket', value: '5-10 Lakhs' },
            { label: 'Last Filing', value: 'AY 2023-24' }
          ]
        };
      case 'health':
        return {
          title: 'Health Department Verification',
          data: [
            { label: 'Vaccination Status', value: 'Complete' },
            { label: 'Health ID', value: 'Active' },
            { label: 'Emergency Contact', value: 'Available' },
            { label: 'Blood Group', value: 'O+' }
          ]
        };
      default:
        return {
          title: 'General Verification',
          data: [
            { label: 'Document Status', value: 'Valid' },
            { label: 'Citizen Status', value: 'Verified' }
          ]
        };
    }
  };

  const authorityData = getAuthoritySpecificData();

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Authority Scanner</Text>
      
      <View style={styles.loginSection}>
        <Text style={styles.sectionTitle}>Authority Login</Text>
        
        <View style={styles.authorityGrid}>
          {authorities.map((auth) => (
            <TouchableOpacity
              key={auth.id}
              style={[
                styles.authorityOption,
                authorityType === auth.id && [styles.selectedAuthority, { borderColor: auth.color }]
              ]}
              onPress={() => setAuthorityType(auth.id)}
            >
              <Text style={styles.authorityIcon}>{auth.icon}</Text>
              <Text style={styles.authorityText}>{auth.name}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <TextInput
          style={styles.input}
          placeholder="Enter Badge/Employee Number"
          value={badgeNumber}
          onChangeText={setBadgeNumber}
        />

        <TouchableOpacity
          style={[styles.scanButton, (!authorityType || !badgeNumber) && styles.buttonDisabled]}
          onPress={mockScanQR}
          disabled={!authorityType || !badgeNumber}
        >
          <Text style={styles.scanButtonText}>📱 Scan Citizen QR Code</Text>
        </TouchableOpacity>
      </View>

      {scannedData && authorityData && (
        <View style={styles.resultSection}>
          <Text style={styles.resultTitle}>{authorityData.title}</Text>
          
          <View style={styles.resultCard}>
            {authorityData.data.map((item, index) => (
              <View key={index} style={styles.resultRow}>
                <Text style={styles.resultLabel}>{item.label}:</Text>
                <Text style={[
                  styles.resultValue,
                  item.color && { color: item.color }
                ]}>
                  {item.value}
                </Text>
              </View>
            ))}
          </View>

          <View style={styles.auditInfo}>
            <Text style={styles.auditTitle}>📋 Audit Trail</Text>
            <Text style={styles.auditText}>
              • Scan logged automatically
            </Text>
            <Text style={styles.auditText}>
              • No personal data stored
            </Text>
            <Text style={styles.auditText}>
              • Citizen will be notified
            </Text>
          </View>
        </View>
      )}

      <View style={styles.infoSection}>
        <Text style={styles.infoTitle}>🔒 Privacy Protection</Text>
        <Text style={styles.infoText}>
          • Authorities see only job-relevant information
        </Text>
        <Text style={styles.infoText}>
          • Personal details remain private
        </Text>
        <Text style={styles.infoText}>
          • All accesses are logged and audited
        </Text>
        <Text style={styles.infoText}>
          • Citizens get notification of all scans
        </Text>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
    paddingHorizontal: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    textAlign: 'center',
    marginVertical: 20,
  },
  loginSection: {
    marginBottom: 30,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 15,
  },
  authorityGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  authorityOption: {
    width: '48%',
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginBottom: 10,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  selectedAuthority: {
    backgroundColor: '#f0f9ff',
  },
  authorityIcon: {
    fontSize: 24,
    marginBottom: 8,
  },
  authorityText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#333',
    textAlign: 'center',
  },
  input: {
    backgroundColor: '#fff',
    borderRadius: 10,
    paddingHorizontal: 15,
    paddingVertical: 12,
    fontSize: 16,
    borderWidth: 1,
    borderColor: '#ddd',
    marginBottom: 20,
  },
  scanButton: {
    backgroundColor: '#2E8B57',
    paddingVertical: 15,
    borderRadius: 10,
    alignItems: 'center',
  },
  buttonDisabled: {
    backgroundColor: '#ccc',
  },
  scanButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  resultSection: {
    marginBottom: 30,
  },
  resultTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 15,
  },
  resultCard: {
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 10,
    marginBottom: 15,
  },
  resultRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  resultLabel: {
    fontSize: 14,
    color: '#666',
    fontWeight: '500',
  },
  resultValue: {
    fontSize: 14,
    color: '#333',
    fontWeight: 'bold',
  },
  auditInfo: {
    backgroundColor: '#e8f4f8',
    padding: 15,
    borderRadius: 10,
  },
  auditTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#2E8B57',
    marginBottom: 8,
  },
  auditText: {
    fontSize: 14,
    color: '#2E8B57',
    marginBottom: 3,
  },
  infoSection: {
    backgroundColor: '#fff3cd',
    padding: 15,
    borderRadius: 10,
    marginBottom: 30,
  },
  infoTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#856404',
    marginBottom: 8,
  },
  infoText: {
    fontSize: 14,
    color: '#856404',
    marginBottom: 3,
  },
});

export default AuthorityDashboard;
