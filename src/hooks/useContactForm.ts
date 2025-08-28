import { useEffect, useState } from 'react';
import { Contact } from '../types/types';
import { saveContact, updateContact } from '../storage/storaje';
import { Alert } from 'react-native';
import { validateEmail, validateName, validatePhone } from '../utils/validations';

export const useContactForm = (contact: Contact | null, onSave: () => void) => {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [email, setEmail] = useState('');
  const [address, setAddress] = useState('');
  const [errors, setErrors] = useState({
    firstName: '',
    lastName: '',
    phoneNumber: '',
    email: '',
    address: '',
  });

  const validateForm = () => {
    const isValid =
      validateName(firstName) &&
      validateName(lastName) &&
      validatePhone(phoneNumber) &&
      validateEmail(email) &&
      address.trim().length >= 5;

    return isValid;
  };

  useEffect(() => {
    if (contact) {
      setFirstName(contact.firstName);
      setLastName(contact.lastName);
      setPhoneNumber(contact.phoneNumber);
      setEmail(contact.email);
      setAddress(contact.address);
    }
  }, [contact]);

  const handleFirstNameChange = (text: string) => {
    setFirstName(text);
    if (!validateName(text)) {
      setErrors(prev => ({
        ...prev,
        firstName: 'First name must be between 2 and 50 characters',
      }));
    } else {
      setErrors(prev => ({ ...prev, firstName: '' }));
    }
  };

  const handleLastNameChange = (text: string) => {
    setLastName(text);
    if (!validateName(text)) {
      setErrors(prev => ({
        ...prev,
        lastName: 'Last name must be between 2 and 50 characters',
      }));
    } else {
      setErrors(prev => ({ ...prev, lastName: '' }));
    }
  };

  const handlePhoneChange = (text: string) => {
    setPhoneNumber(text);
    if (!validatePhone(text)) {
      setErrors(prev => ({
        ...prev,
        phoneNumber: 'Please enter a valid 10-digit phone number',
      }));
    } else {
      setErrors(prev => ({ ...prev, phoneNumber: '' }));
    }
  };

  const handleEmailChange = (text: string) => {
    setEmail(text);
    if (!validateEmail(text)) {
      setErrors(prev => ({
        ...prev,
        email: 'Please enter a valid email address',
      }));
    } else {
      setErrors(prev => ({ ...prev, email: '' }));
    }
  };

  const handleAddressChange = (text: string) => {
    setAddress(text);
    if (text.trim().length < 5) {
      setErrors(prev => ({
        ...prev,
        address: 'Address must be at least 5 characters long',
      }));
    } else {
      setErrors(prev => ({ ...prev, address: '' }));
    }
  };

  const handleSave = async () => {
    const newContact: Contact = {
      id: contact?.id || Date.now().toString(),
      firstName,
      lastName,
      phoneNumber,
      email,
      address,
    };

    if (contact && validateForm()) {
      await updateContact(newContact);
      onSave();
    } else {
      if (validateForm()) {
        await saveContact(newContact);
        onSave();
       } else {
          Alert.alert('Error', 'Please fill all fields correctly');
       }
    }
  };

  return {
    handleSave,
    firstName,
    lastName,
    phoneNumber,
    email,
    address,
    errors,
    handleFirstNameChange,
    handleLastNameChange,
    handlePhoneChange,
    handleEmailChange,
    handleAddressChange,
  };
};
