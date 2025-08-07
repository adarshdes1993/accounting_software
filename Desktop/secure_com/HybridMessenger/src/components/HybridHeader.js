import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';

const HybridHeader = ({ title, showCallButtons = false }) => (
  <View style={styles.header}>
    <Text style={styles.title}>{title}</Text>
    <View style={styles.iconGroup}>
      {showCallButtons && (
        <>
          <TouchableOpacity>
            <Icon name="videocam" style={styles.icon} />
          </TouchableOpacity>
          <TouchableOpacity>
            <Icon name="call" style={styles.icon} />
          </TouchableOpacity>
        </>
      )}
      <Icon name="search" style={styles.icon} />
      <Icon name="more-vert" style={styles.icon} />
    </View>
  </View>
);

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 15,
    backgroundColor: '#075E54',
  },
  title: {
    color: 'white',
    fontSize: 20,
    fontWeight: 'bold',
  },
  iconGroup: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  icon: {
    color: 'white',
    fontSize: 24,
    marginLeft: 16,
  },
});

export default HybridHeader;
