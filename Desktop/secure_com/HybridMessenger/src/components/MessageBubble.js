import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';

const MessageBubble = ({ isMe, message, time }) => {
  return (
    <View style={[
      styles.bubble,
      isMe ? styles.outgoing : styles.incoming
    ]}>
      <Text style={styles.messageText}>{message}</Text>
      <View style={styles.timeContainer}>
        <Text style={styles.timeText}>{time}</Text>
        {isMe && <Icon name="check" style={styles.statusIcon} />}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  bubble: {
    maxWidth: '80%',
    marginVertical: 4,
    padding: 10,
    borderRadius: 16,
    flexDirection: 'column',
  },
  outgoing: {
    backgroundColor: '#dcf8c6',
    alignSelf: 'flex-end',
    borderTopRightRadius: 0,
  },
  incoming: {
    backgroundColor: '#fff',
    alignSelf: 'flex-start',
    borderTopLeftRadius: 0,
  },
  messageText: {
    fontSize: 16,
    color: '#333',
  },
  timeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
    alignSelf: 'flex-end',
  },
  timeText: {
    fontSize: 12,
    color: '#777',
    marginRight: 4,
  },
  statusIcon: {
    fontSize: 14,
    color: '#34b7f1',
  },
});

export default MessageBubble;
