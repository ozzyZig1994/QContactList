import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { ContactItemProps } from '../types/types';

export const ContactItem: React.FC<ContactItemProps> = ({
  contact,
  onDelete,
  onEdit,
}) => {

  return (
    <View style={styles.contactItem}>
      <View style={styles.contactInfo}>
        <Text style={styles.name}>{`${contact.firstName} ${contact.lastName}`}</Text>
        <Text style={styles.details}>{contact.phoneNumber}</Text>
        <Text style={styles.details}>{contact.email}</Text>
      </View>
      <View style={styles.actions}>
        <TouchableOpacity
          style={styles.editButton}
          onPress={() => onEdit(contact)}
        >
          <Text style={styles.buttonText}>Edit</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.deleteButton}
          onPress={() => onDelete(contact.id)}
        >
          <Text style={styles.buttonText}>Delete</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  contactItem: {
    flexDirection: 'row',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#ccc',
  },
  contactInfo: {
    flex: 1,
  },
  name: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  details: {
    fontSize: 14,
    color: '#666',
  },
  actions: {
    flexDirection: 'row',
    paddingVertical: 16,
  },
  editButton: {
    backgroundColor: '#007AFF',
    justifyContent: 'center',
    borderRadius: 6,
    marginRight: 8,
    paddingHorizontal: 12,
  },
  deleteButton: {
    backgroundColor: '#FF3B30',
    justifyContent: 'center',
    borderRadius: 6,
    paddingHorizontal: 12,
  },
  buttonText: {
    color: '#fff',
  },
});
