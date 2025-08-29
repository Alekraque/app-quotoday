import { Image, StyleSheet, View } from "react-native";


export const Header = () => {
    return (
        <View style={styles.container}>
            <Image 
            source={require('../assets/logo.png')}
            style={styles.logo}
            />
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        marginVertical: 20
    },
    logo: {
        marginTop: 40,
        marginBottom: 20
    }
})
