import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
// import { Audio } from 'expo-av'; // Expo 사용 시

const Recording = () => {
  const [recording, setRecording] = useState(null);
  const [recordingTime, setRecordingTime] = useState('00:00.00');

  const startRecording = async () => {
    // 녹음 시작 로직
    // const { recording } = await Audio.Recording.createAsync(Audio.RECORDING_OPTIONS_PRESET_HIGH_QUALITY);
    // setRecording(recording);
  };

  const stopRecording = async () => {
    // 녹음 정지 로직
    // await recording.stopAndUnloadAsync();
    // setRecording(null);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Catch a Mouse</Text>
      <Text style={styles.time}>{recordingTime}</Text>
      
      <View style={styles.waveform}>
        {/* 파형 표시 */}
      </View>

      <View style={styles.controls}>
        <TouchableOpacity onPress={startRecording} style={styles.button}>
          <Text>녹음</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={stopRecording} style={styles.button}>
          <Text>정지</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 24,
    marginBottom: 10,
  },
  time: {
    fontSize: 48,
    marginBottom: 20,
  },
  waveform: {
    width: '80%',
    height: 100,
    backgroundColor: '#f0f0f0',
    marginBottom: 20,
  },
  controls: {
    flexDirection: 'row',
  },
  button: {
    margin: 10,
    padding: 10,
    backgroundColor: '#ddd',
    borderRadius: 5,
  },
});

export default Recording;