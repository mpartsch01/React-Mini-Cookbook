import {View, Text, Button, StyleSheet, Image, Animated} from "react-native";
import {NativeStackScreenProps} from "@react-navigation/native-stack";
import {RootStackParamList} from "@/app/index";
import ScrollView = Animated.ScrollView;

interface HomeScreenProps extends NativeStackScreenProps<RootStackParamList, "Home">{}// this is a type that extends the NativeStackScreenProps type. It's a generic type that takes two arguments. The first argument is the type of the params list that we're using. The second argument is the name of the screen that we're using. We're using the Home screen, so we're going to pass in "Home" as the second argument. We're going to pass in the Root

export default function HomeScreen({navigation}: HomeScreenProps)
{
    const onPressRecipe  = (title:string) => navigation.navigate("Recipe", {title: title});


    return(
        <ScrollView>
            <View style={styles.container}>
            <Text style={styles.title}>Home</Text>
            <Text style={styles.message}>Michaela Richelle Sallese's Favorite Recipes</Text>
            <Image style={styles.image} source={require('../assets/images/deep-dish-pizza.jpg')} />
            <Button
                title="Deep Dish Pizza"
                onPress={ () => onPressRecipe("Deep Dish Pizza")}
                color={"#bb0000"}
            />

            <Image style={styles.image} source={require('../assets/images/mac-and-cheese.jpg')} />
            <Button
                title="Mac and Cheese For One"
                onPress={ () => onPressRecipe("Mac and Cheese For One")}
                color={"#dd2afc"}
            />
            <Image style={styles.image} source={require('../assets/images/pineapple-upside-down-cake.jpg')} />
            <Button
                title="Pineapple Upside Down Cake"
                onPress={ () => onPressRecipe("Pineapple Upside Down Cake")}
                color={"#e0be12"}
            />
            </View>
        </ScrollView>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#ffd1f2'
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 20

    },
    message:{
        fontSize: 18,
        marginBottom: 20
    },
    image:{
        width: 200,
        height: 200,
        marginTop: 5,
        marginBottom: 5
    }
})