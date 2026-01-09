import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Button } from 'react-native';

const ToggleItem = ({ date, number, suspicionRate }) => {
    const [isContentVisible, setIsContentVisible] = useState(false);

    const toggleContent = () => {
        setIsContentVisible(!isContentVisible);
    };

    return (
        <View>
            <TouchableOpacity style={styles.toggleBox} onPress={toggleContent}>
                <Text>{date}</Text>
            </TouchableOpacity>
            {isContentVisible && (
                <View style={styles.contentBox}>
                    <Text style={styles.infoText}>번호: {number}</Text>
                    <Text style={styles.infoText}>보이스피싱 의심 확률: {suspicionRate}%</Text>
                    <View style={styles.buttonContainer}>
                        <Button title="통화 내용 텍스트 보기" onPress={() => {}} />
                        <Button title="보이스피싱 신고하기" onPress={() => {}} />
                    </View>
                </View>
            )}
        </View>
    );
};

function History() {
    return (
        <View style={styles.container}>
            <View style={styles.topContainer}>
                <Text style={styles.logo}>Catch a Mouse</Text>
            </View>
            <View style={styles.middleContainer}>
                <Text style={styles.pageName}>HISTORY</Text>
            </View>

            <ToggleItem 
                date="2024년 11월 18일 월요일의 통화" 
                number="010-2526-0068" 
                suspicionRate={30} 
            />
            <ToggleItem 
                date="2024년 11월 10일 일요일의 통화" 
                number="010-0000-0000" 
                suspicionRate={50} 
            />
            <ToggleItem 
                date="2024년 11월 7일 목요일의 통화" 
                number="010-1111-1111" 
                suspicionRate={70} 
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
      flex: 1,
      justifyContent: 'space-between',
    },
    topContainer: {
      marginTop: 10,
      alignItems: 'center',
    },
    logo: {
      fontWeight: 'bold',
      fontSize: 50,
    },
    middleContainer: {
      alignItems: 'center',
    },
    pageName: {
        fontSize: 20,
        textAlign: 'center',
        marginVertical: 20,
    },
    toggleBox: {
        width: '100%',
        height: 70,
        backgroundColor: 'darkgrey',
        justifyContent: 'center',
        alignItems: 'center',
        marginVertical: 15,
        transition: 'height 0.2s',
    },
    contentBox: {
        overflow: 'hidden',
        backgroundColor: 'lightgrey',
        textAlign: 'center',
        padding: 10,
        height: 150,
        transition: 'height 0.2s',
    },
    infoText: {
        margin: 8,
    },
    buttonContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    button: {
        width: '47%',
        height: 40,
        fontSize: 12,
        fontWeight: 'normal',
        marginTop: '7%',
        backgroundColor: 'white',
    },
});

export default History;