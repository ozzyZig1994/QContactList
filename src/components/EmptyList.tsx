import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

export const EmptyList = () => {
  return (
    <View style={styles.emptyContainer}>
      <Text style={styles.emptyText}>No contacts found</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  emptyContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 50,
  },
  emptyText: {
    fontSize: 16,
    color: '#666',
  },
});
