import React from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';
import FontAwesome6 from '@expo/vector-icons/FontAwesome6';

const Boat = ({ name, description, picture }) => {
    return (
        <View style={styles.boatCard}>
            {/* Boat name box */}
            <View style={styles.nameBox}>
                <View style={styles.nameRow}>
                    <FontAwesome6 name="sailboat" size={24} color="black" />
                    <Text style={styles.nameText}>{name}</Text>
                </View>
            </View>

            {/* Description box */}
            <View style={styles.descriptionBox}>
                <Text style={styles.descriptionText}>{description}</Text>
            </View>

            {/* Image with border */}
            <Image source={picture} style={styles.boatImage} />
        </View>
    );
};

const styles = StyleSheet.create({
    boatCard: {
        backgroundColor: '#e6f2ff',
        borderWidth: 2,
        borderColor: 'skyblue',
        borderRadius: 10,
        padding: 10,
        marginBottom: 20,
        alignItems: 'center',
    },
    nameBox: {
        backgroundColor: '#cce0ff',
        borderWidth: 1,
        borderColor: 'navy',
        borderRadius: 5,
        width: '100%',
        padding: 5,
        marginBottom: 10,
    },
    nameRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
    },
    nameText: {
        fontSize: 18,
        fontWeight: 'bold',
        color: 'navy',
        marginLeft: 5,
    },
    descriptionBox: {
        backgroundColor: '#cce0ff',
        borderWidth: 1,
        borderColor: 'navy',
        borderRadius: 5,
        padding: 8,
        width: '100%',
        marginBottom: 10,
    },
    descriptionText: {
        fontSize: 14,
        color: 'black',
        textAlign: 'center',
    },
    boatImage: {
        width: 350,
        height: 250,
        borderRadius: 10,
        borderWidth: 2,
        borderColor: 'blue',
    },
});

export default Boat;
