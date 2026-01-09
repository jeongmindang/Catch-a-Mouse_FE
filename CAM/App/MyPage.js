import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet, ScrollView } from 'react-native';

const MyPage = () => {
  const [contacts, setContacts] = useState([{ id: Date.now(), name: '', number: '' }]);

  const addContact = () => {
    setContacts([...contacts, { id: Date.now(), name: '', number: '' }]);
  };

  const deleteContact = (id) => {
    setContacts(contacts.filter(contact => contact.id !== id));
  };

  const handleInputChange = (id, field, value) => {
    setContacts(contacts.map(contact => (
      contact.id === id ? { ...contact, [field]: value } : contact
    )));
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.topContainer}>
        <Text style={styles.logo}>Catch a Mouse</Text>
      </View>
      <View style={styles.middleContainer}>
        <Text style={styles.pageName}>MY PAGE</Text>
      </View>
      <View style={styles.titleInfo}>
        <Text style={styles.subTitle}>USER INFORMATION</Text>
        <View style={styles.inputInfo}>
          <Text style={styles.label}>USER NAME </Text>
          <TextInput style={styles.input} />
        </View>
        <View style={styles.inputInfo}>
          <Text style={styles.label}>USER AGE </Text>
          <TextInput style={styles.input} />
        </View>
      </View>
      <View style={styles.titleContact}>
        <Text style={styles.subTitle2}>EMERGENCY CONTACT</Text>
        <Text style={styles.label}> NAME NUMBER </Text>
        {contacts.map(contact => (
          <View key={contact.id} style={styles.inputContact}>
            <TextInput
              style={styles.input}
              value={contact.name}
              onChangeText={(text) => handleInputChange(contact.id, 'name', text)}
            />
            <TextInput
              style={styles.input}
              value={contact.number}
              onChangeText={(text) => handleInputChange(contact.id, 'number', text)}
            />
            <Button title="+" onPress={addContact} />
            <Button title="-" onPress={() => deleteContact(contact.id)} />
          </View>
        ))}
      </View>
      <View style={styles.explain}>
        <Text style={styles.exTitle}>EMERGENCY CONTACT</Text>
        <View style={styles.exText}>
          <Text style={styles.explanation}>: 통화 중 보이스피싱 의심 확률이 70%를 넘을 시 위 긴급 연락처에 저장된 번호로 경고 알림톡이 전송됩니다.</Text>
        </View>
      </View>
      <View style={styles.bottomContainer}>
        <Button title="저장하기" onPress={() => {}} />
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  topContainer: {
    alignItems: 'center',
    marginBottom: 20,
  },
  logo: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  middleContainer: {
    alignItems: 'center',
    marginBottom: 20,
  },
  pageName: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  titleInfo: {
    marginBottom: 20,
  },
  subTitle: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  inputInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  label: {
    width: 100,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 10,
    flex: 1,
  },
  titleContact: {
    marginBottom: 20,
  },
  subTitle2: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  inputContact: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  explain: {
    marginBottom: 20,
  },
  exTitle: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  exText: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  explanation: {
    marginLeft: 10,
  },
  bottomContainer: {
    alignItems: 'center',
  },
});

export default MyPage;