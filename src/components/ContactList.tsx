import React from 'react';
import { StyleSheet, FlatList } from 'react-native';
import { ContactListProps } from '../types/types';
import { ContactItem } from './ContactItem';
import { EmptyList } from './EmptyList';

export const ContactList: React.FC<ContactListProps> = ({
  contacts,
  onEdit,
  onDelete,
}) => {

  return (
    <FlatList
      data={contacts}
      renderItem={
        ({item}) => <ContactItem
        contact={item}
        onEdit={onEdit}
        onDelete={onDelete} />
      }
      keyExtractor={item => item.id}
      style={styles.container}
      ListEmptyComponent={EmptyList}
    />
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
