import React, { useState } from 'react';
import { View, Text, StyleSheet, Switch, Button } from 'react-native';

function Setup() {
  const [isPopup30Enabled, setIsPopup30Enabled] = useState(false);
  const [isPopup50Enabled, setIsPopup50Enabled] = useState(false);
  const [isPopup70Enabled, setIsPopup70Enabled] = useState(false);
  const [isPopup90Enabled, setIsPopup90Enabled] = useState(false);
  const [isStop70Enabled, setIsStop70Enabled] = useState(false);
  const [isStop90Enabled, setIsStop90Enabled] = useState(false);

  return (
    <View style={styles.container}>
      <View style={styles.topContainer}>
        <Text style={styles.logo}>Catch a Mouse</Text>
      </View>
      <View style={styles.middleContainer}>
        <Text style={styles.pageName}>MY PAGE</Text>
      </View>
      <View style={styles.popup}>
        <Text style={styles.popupText}>POP-UP</Text>
        <View style={styles.setup}>
          <Text style={styles.label}>보이스피싱 의심 확률 30% 시 팝업 알림</Text>
          <Switch
            value={isPopup30Enabled}
            onValueChange={setIsPopup30Enabled}
          />
        </View>
        <View style={styles.setup}>
          <Text style={styles.label}>보이스피싱 의심 확률 50% 시 팝업 알림</Text>
          <Switch
            value={isPopup50Enabled}
            onValueChange={setIsPopup50Enabled}
          />
        </View>
        <View style={styles.setup}>
          <Text style={styles.label}>보이스피싱 의심 확률 70% 시 팝업 알림</Text>
          <Switch
            value={isPopup70Enabled}
            onValueChange={setIsPopup70Enabled}
          />
        </View>
        <View style={styles.setup}>
          <Text style={styles.label}>보이스피싱 의심 확률 90% 시 팝업 알림</Text>
          <Switch
            value={isPopup90Enabled}
            onValueChange={setIsPopup90Enabled}
          />
        </View>
      </View>
      <View style={styles.forceStop}>
        <Text style={styles.stopText}>FORCE STOP</Text>
        <View style={styles.setup}>
          <Text style={styles.label}>보이스피싱 의심 확률 70% 초과 시 통화 강제 종료</Text>
          <Switch
            value={isStop70Enabled}
            onValueChange={setIsStop70Enabled}
          />
        </View>
        <View style={styles.setup}>
          <Text style={styles.label}>보이스피싱 의심 확률 90% 초과 시 통화 강제 종료</Text>
          <Switch
            value={isStop90Enabled}
            onValueChange={setIsStop90Enabled}
          />
        </View>
      </View>
      <View style={styles.bottomContainer}>
        <Button title="저장하기" onPress={() => {}} />
      </View>
    </View>
  );
}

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
  popup: {
    marginBottom: 20,
  },
  popupText: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  setup: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  label: {
    fontSize: 16,
  },
  forceStop: {
    marginBottom: 20,
  },
  stopText: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  bottomContainer: {
    alignItems: 'center',
  },
});

export default Setup;