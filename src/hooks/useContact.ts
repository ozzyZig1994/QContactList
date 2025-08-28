import { useEffect, useState } from 'react';
import { Contact } from '../types/types';
import { deleteContact, getContacts } from '../storage/storaje';
import { Alert } from 'react-native';

export const useContact = () => {
  const [contacts, setContacts] = useState<Contact[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [selectedContact, setSelectedContact] = useState<Contact | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    loadContacts();
  }, []);

  const loadContacts = async () => {
    const loadedContacts = await getContacts();
    setContacts(loadedContacts);
  };

  const filteredContacts = contacts.filter((contact) => {
    const searchLower = searchQuery.toLowerCase();
    return (
      contact.firstName.toLowerCase().startsWith(searchLower) ||
      contact.phoneNumber.startsWith(searchQuery) ||
      contact.email.toLowerCase().startsWith(searchLower) ||
      contact.address.toLowerCase().startsWith(searchLower)
    );
  });

  const handleOnSave = () => {
    setShowForm(false);
    setSelectedContact(null);
    loadContacts();
  };

  const handleOnCancel = () => {
    setShowForm(false);
    setSelectedContact(null);
  };

  const handleOnEdit = (contact: Contact) => {
    setSelectedContact(contact);
    setShowForm(true);
  };

  const handleOnDelete = (id: string) => {
    Alert.alert(
      'Delete Contact',
      'Are you sure you want to delete this contact?',
      [
        {
          text: 'Cancel',
          style: 'cancel',
        },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: async () => {
            try {
              await deleteContact(id);
              loadContacts();
            } catch (error) {
              Alert.alert('Error', 'Failed to delete contact');
            }
          },
        },
      ]
    );
  };

  return {
    showForm,
    setShowForm,
    selectedContact,
    searchQuery,
    setSearchQuery,
    filteredContacts,
    handleOnSave,
    handleOnCancel,
    handleOnEdit,
    handleOnDelete,
  };
};
