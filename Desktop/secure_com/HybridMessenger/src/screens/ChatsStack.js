import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import ChatsScreen from './ChatsScreen';
import ConversationScreen from './ConversationScreen';

const Stack = createStackNavigator();

export default function ChatsStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen name="Chats" component={ChatsScreen} />
      <Stack.Screen name="Conversation" component={ConversationScreen} />
    </Stack.Navigator>
  );
}
