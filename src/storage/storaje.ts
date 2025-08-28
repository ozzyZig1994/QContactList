import AsyncStorage from '@react-native-async-storage/async-storage';
import { Contact } from '../types/types';

const CONTACTS_KEY = 'contacts';

export const saveContact = async (contact: Contact) => {
  try {
    const existingContacts = await getContacts();
    const updatedContacts = [...existingContacts, contact];
    await AsyncStorage.setItem(CONTACTS_KEY, JSON.stringify(updatedContacts));
  } catch (error) {
    console.error('Error saving contact:', error);
  }
};

export const getContacts = async (): Promise<Contact[]> => {
  try {
    const contacts = await AsyncStorage.getItem(CONTACTS_KEY);
    return contacts ? JSON.parse(contacts) : [];
  } catch (error) {
    console.error('Error getting contacts:', error);
    return [];
  }
};

export const updateContact = async (updatedContact: Contact) => {
  try {
    const contacts = await getContacts();
    const updatedContacts = contacts.map(contact =>
      contact.id === updatedContact.id ? updatedContact : contact
    );
    await AsyncStorage.setItem(CONTACTS_KEY, JSON.stringify(updatedContacts));
  } catch (error) {
    console.error('Error updating contact:', error);
  }
};

export const deleteContact = async (id: string) => {
  try {
    const contacts = await getContacts();
    const filteredContacts = contacts.filter(contact => contact.id !== id);
    await AsyncStorage.setItem(CONTACTS_KEY, JSON.stringify(filteredContacts));
  } catch (error) {
    console.error('Error deleting contact:', error);
  }
};
