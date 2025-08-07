import React, { useState } from 'react';
import { View, TextInput, TouchableOpacity, StyleSheet } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import theme from '../theme';

const ChatInput = () => {
  const [message, setMessage] = useState('');

  return (
    <View style={styles.inputContainer}>
      <Icon name="emoji-emotions" size={24} color="#666" />
      <TextInput
        style={styles.input}
        multiline
        placeholder="Type a message"
        value={message}
        onChangeText={setMessage}
      />
      {message ? (
        <TouchableOpacity>
          <Icon name="send" size={24} color={theme.colors.botimBlue} />
        </TouchableOpacity>
      ) : (
        <>
          <Icon name="attach-file" size={24} color="#666" />
          <Icon name="mic" size={24} color="#666" />
        </>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 10,
    backgroundColor: 'white',
    borderTopWidth: 1,
    borderTopColor: '#e0e0e0',
  },
  input: {
    flex: 1,
    fontSize: 16,
    marginHorizontal: 8,
    paddingVertical: 4,
    color: '#333',
  },
});

export default ChatInput;
