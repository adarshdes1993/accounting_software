import React from 'react';
import { View, Text, Image, FlatList, TouchableOpacity, StyleSheet } from 'react-native';

const statusUpdates = [
  // Example data
  { id: '1', name: 'Alice', avatar: 'https://randomuser.me/api/portraits/women/1.jpg' },
  { id: '2', name: 'Bob', avatar: 'https://randomuser.me/api/portraits/men/2.jpg' },
];

const StatusView = () => {
  return (
    <View style={styles.statusContainer}>
      <View style={styles.myStatus}>
        <Image source={require('../assets/my-status.jpg')} style={styles.statusCircle} />
        <Text>My Status</Text>
      </View>
      <FlatList
        horizontal
        data={statusUpdates}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity style={styles.statusItem}>
            <View style={styles.statusBorder}>
              <Image source={{ uri: item.avatar }} style={styles.statusCircle} />
            </View>
            <Text>{item.name}</Text>
          </TouchableOpacity>
        )}
        showsHorizontalScrollIndicator={false}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  statusContainer: {
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  myStatus: {
    alignItems: 'center',
    marginBottom: 10,
  },
  statusCircle: {
    width: 68,
    height: 68,
    borderRadius: 34,
    marginBottom: 4,
  },
  statusItem: {
    alignItems: 'center',
    marginRight: 16,
  },
  statusBorder: {
    borderWidth: 2,
    borderColor: '#075E54',
    borderRadius: 36,
    padding: 2,
    marginBottom: 4,
  },
});

export default StatusView;
