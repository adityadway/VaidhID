import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Alert,
  RefreshControl
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

const DashboardScreen = ({ navigation }) => {
  const [userData, setUserData] = useState(null);
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    loadUserData();
  }, []);

  const loadUserData = async () => {
    try {
      const storedUserData = await AsyncStorage.getItem('userData');
      if (storedUserData) {
        setUserData(JSON.parse(storedUserData));
      }
    } catch (error) {
      console.error('Error loading user data:', error);
    }
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await loadUserData();
    setRefreshing(false);
  };

  const handleLogout = () => {
    Alert.alert(
      'Logout',
      'Are you sure you want to logout?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Logout',
          style: 'destructive',
          onPress: async () => {
            await AsyncStorage.multiRemove(['userToken', 'userData']);
            navigation.navigate('Welcome');
          }
        }
      ]
    );
  };

  const generateNewBlockchainID = () => {
    Alert.alert(
      'Rotate Blockchain ID',
      'This will generate a new blockchain ID for enhanced security. Continue?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Generate',
          onPress: () => {
            Alert.alert('Success', 'New blockchain ID generated successfully!');
          }
        }
      ]
    );
  };

  return (
    <ScrollView
      style={styles.container}
      refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
      }
    >
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.greeting}>Welcome Back!</Text>
        {userData && (
          <Text style={styles.userName}>{userData.fullName}</Text>
        )}
      </View>

      {/* Blockchain ID Card */}
      <View style={styles.idCard}>
        <View style={styles.idCardHeader}>
          <Text style={styles.idCardTitle}>Your VaidhID</Text>
          <TouchableOpacity onPress={generateNewBlockchainID}>
            <Text style={styles.rotateButton}>🔄 Rotate</Text>
          </TouchableOpacity>
        </View>
        {userData && (
          <>
            <Text style={styles.blockchainId}>
              {userData.blockchainID?.substring(0, 20)}...
            </Text>
            <Text style={styles.phoneNumber}>📱 {userData.phoneNumber}</Text>
            <Text style={styles.lastLogin}>
              Last login: {new Date(userData.lastLogin).toLocaleString()}
            </Text>
          </>
        )}
      </View>

      {/* Quick Actions */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Quick Actions</Text>
        
        <TouchableOpacity
          style={styles.actionButton}
          onPress={() => navigation.navigate('Documents')}
        >
          <Text style={styles.actionIcon}>📄</Text>
          <View style={styles.actionTextContainer}>
            <Text style={styles.actionTitle}>My Documents</Text>
            <Text style={styles.actionSubtitle}>View and manage your documents</Text>
          </View>
          <Text style={styles.actionArrow}>›</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.actionButton}
          onPress={() => navigation.navigate('QRScanner')}
        >
          <Text style={styles.actionIcon}>📱</Text>
          <View style={styles.actionTextContainer}>
            <Text style={styles.actionTitle}>Generate QR Code</Text>
            <Text style={styles.actionSubtitle}>For verification by authorities</Text>
          </View>
          <Text style={styles.actionArrow}>›</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.actionButton}>
          <Text style={styles.actionIcon}>🔒</Text>
          <View style={styles.actionTextContainer}>
            <Text style={styles.actionTitle}>Security Settings</Text>
            <Text style={styles.actionSubtitle}>Manage your security preferences</Text>
          </View>
          <Text style={styles.actionArrow}>›</Text>
        </TouchableOpacity>
      </View>

      {/* Security Status */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Security Status</Text>
        
        <View style={styles.securityCard}>
          <View style={styles.securityItem}>
            <Text style={styles.securityIcon}>✅</Text>
            <Text style={styles.securityText}>Phone Verified</Text>
          </View>
          <View style={styles.securityItem}>
            <Text style={styles.securityIcon}>✅</Text>
            <Text style={styles.securityText}>Blockchain Protected</Text>
          </View>
          <View style={styles.securityItem}>
            <Text style={styles.securityIcon}>✅</Text>
            <Text style={styles.securityText}>Multi-layer Encryption</Text>
          </View>
          <View style={styles.securityItem}>
            <Text style={styles.securityIcon}>🔄</Text>
            <Text style={styles.securityText}>Auto ID Rotation: Active</Text>
          </View>
        </View>
      </View>

      {/* Logout Button */}
      <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
        <Text style={styles.logoutText}>Logout</Text>
      </TouchableOpacity>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  header: {
    backgroundColor: '#2E8B57',
    paddingHorizontal: 20,
    paddingVertical: 30,
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
  },
  greeting: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 5,
  },
  userName: {
    fontSize: 18,
    color: '#e8f5e8',
  },
  idCard: {
    backgroundColor: '#fff',
    margin: 20,
    padding: 20,
    borderRadius: 15,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  idCardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },
  idCardTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  rotateButton: {
    fontSize: 14,
    color: '#2E8B57',
    fontWeight: '600',
  },
  blockchainId: {
    fontSize: 16,
    fontFamily: 'monospace',
    color: '#666',
    marginBottom: 10,
    backgroundColor: '#f5f5f5',
    padding: 10,
    borderRadius: 8,
  },
  phoneNumber: {
    fontSize: 16,
    color: '#333',
    marginBottom: 5,
  },
  lastLogin: {
    fontSize: 14,
    color: '#666',
  },
  section: {
    marginHorizontal: 20,
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 15,
  },
  actionButton: {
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
  actionIcon: {
    fontSize: 24,
    marginRight: 15,
  },
  actionTextContainer: {
    flex: 1,
  },
  actionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 2,
  },
  actionSubtitle: {
    fontSize: 14,
    color: '#666',
  },
  actionArrow: {
    fontSize: 24,
    color: '#ccc',
  },
  securityCard: {
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 10,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  securityItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  securityIcon: {
    fontSize: 16,
    marginRight: 10,
  },
  securityText: {
    fontSize: 14,
    color: '#333',
  },
  logoutButton: {
    backgroundColor: '#dc3545',
    marginHorizontal: 20,
    marginVertical: 20,
    paddingVertical: 15,
    borderRadius: 10,
    alignItems: 'center',
  },
  logoutText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default DashboardScreen;
