import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView
} from 'react-native';

const DocumentsScreen = ({ navigation }) => {
  const mockDocuments = [
    {
      id: 1,
      type: 'aadhaar',
      name: 'Aadhaar Card',
      number: '1234-5678-9012',
      status: 'verified',
      icon: '🆔'
    },
    {
      id: 2,
      type: 'pan',
      name: 'PAN Card',
      number: 'ABCDE1234F',
      status: 'verified',
      icon: '💳'
    },
    {
      id: 3,
      type: 'license',
      name: 'Driving License',
      number: 'DL1420110012345',
      status: 'pending',
      icon: '🚗'
    }
  ];

  return (
    <View style={styles.container}>
      <ScrollView style={styles.scrollView}>
        <Text style={styles.title}>My Documents</Text>
        
        {mockDocuments.map((doc) => (
          <TouchableOpacity key={doc.id} style={styles.documentCard}>
            <View style={styles.documentIcon}>
              <Text style={styles.icon}>{doc.icon}</Text>
            </View>
            <View style={styles.documentInfo}>
              <Text style={styles.documentName}>{doc.name}</Text>
              <Text style={styles.documentNumber}>{doc.number}</Text>
              <View style={styles.statusContainer}>
                <Text style={[
                  styles.status,
                  doc.status === 'verified' ? styles.verified : styles.pending
                ]}>
                  {doc.status === 'verified' ? '✅ Verified' : '⏳ Pending'}
                </Text>
              </View>
            </View>
            <Text style={styles.arrow}>›</Text>
          </TouchableOpacity>
        ))}

        <TouchableOpacity style={styles.addButton}>
          <Text style={styles.addButtonText}>+ Add New Document</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  scrollView: {
    flex: 1,
    paddingHorizontal: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginVertical: 20,
  },
  documentCard: {
    backgroundColor: '#fff',
    flexDirection: 'row',
    alignItems: 'center',
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  documentIcon: {
    marginRight: 15,
  },
  icon: {
    fontSize: 24,
  },
  documentInfo: {
    flex: 1,
  },
  documentName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 4,
  },
  documentNumber: {
    fontSize: 14,
    color: '#666',
    marginBottom: 4,
  },
  statusContainer: {
    alignSelf: 'flex-start',
  },
  status: {
    fontSize: 12,
    fontWeight: '600',
  },
  verified: {
    color: '#28a745',
  },
  pending: {
    color: '#ffc107',
  },
  arrow: {
    fontSize: 20,
    color: '#ccc',
  },
  addButton: {
    backgroundColor: '#2E8B57',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 20,
    marginBottom: 40,
  },
  addButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default DocumentsScreen;
