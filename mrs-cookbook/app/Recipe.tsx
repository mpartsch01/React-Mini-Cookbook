import {View, Text, StyleSheet, Image, FlatList, Animated} from "react-native";
import {NativeStackScreenProps} from "@react-navigation/native-stack";
import {RootStackParamList} from "@/app/index";
import {detailedRecipes, Recipe} from "@/app/detailed-recipes";
import ScrollView = Animated.ScrollView;
interface RecipeScreenProps extends NativeStackScreenProps<RootStackParamList, "Recipe">{}


export default function RecipeScreen({route}:RecipeScreenProps)
{
    const {title} = route.params;
    return(
        <ScrollView>
            {detailedRecipes.map((recipe: Recipe, index) => {

                    if(recipe.title === title)//return a FlatList returning just the objects? keyextractor based on item title. renderItem and call individual
                    {
                        return <RenderRecipe
                            key={index} title={recipe.title} directions={recipe.directions}
                            image={recipe.image} ingredients={recipe.ingredients}
                        />
                    }
                }
            )}
        </ScrollView>
    );
}
//need to do a switch case for making it display image. case : "name" return<Image source ={require(".filepath")} give a !
function RenderRecipe(detailedRecipe: Recipe)
{
    switch(detailedRecipe.title){
        case 'Deep Dish Pizza' :
            return(
            <View style={styles.container}>
        <Text style={styles.titlePretty}>{detailedRecipe.title}</Text>
            <Image style={styles.image} source={require('../assets/images/deep-dish-pizza.jpg')}></Image>
                <Text style={styles.sectionHeader}>Ingredients</Text>
                {detailedRecipe.ingredients.map(item => (
                    <Text key={item}>•{item}</Text>
                ))}
                <Text style={styles.sectionHeader}>Directions</Text>
                {detailedRecipe.directions.map(item => (
                    <Text key={item}>•{item}</Text>
                ))}
        </View>
            )
        case 'Mac and Cheese For One' :
            return(
                <View style={styles.container}>
                    <Text style={styles.titlePretty}>{detailedRecipe.title}</Text>
                    <Image style={styles.image} source={require('../assets/images/mac-and-cheese.jpg')}></Image>
                    <Text style={styles.sectionHeader}>Ingredients</Text>
                    {detailedRecipe.ingredients.map(item => (
                        <Text key={item}>•{item}</Text>
                    ))}
                    <Text style={styles.sectionHeader}>Directions</Text>
                    {detailedRecipe.directions.map(item => (
                        <Text key={item}>•{item}</Text>
                    ))}
                </View>
            )
        case 'Pineapple Upside Down Cake' :
            return(
                <View style={styles.container}>
                    <Text style={styles.titlePretty}>{detailedRecipe.title}</Text>
                    <Image style={styles.image} source={require('../assets/images/pineapple-upside-down-cake.jpg')}></Image>
                    <Text style={styles.sectionHeader}>Ingredients</Text>
                    {detailedRecipe.ingredients.map(item => (
                        <Text key={item}>•{item}</Text>
                    ))}
                    <Text style={styles.sectionHeader}>Directions</Text>
                    {detailedRecipe.directions.map(item => (
                        <Text key={item}>•{item}</Text>
                    ))}
                </View>
            )
    }
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 50,
        marginLeft: 1,
        backgroundColor: '#ffd1f2'
    },
    item: {
        padding: 20,
        fontSize: 15,
        marginTop: 5,
    },
    image:{
        width: 200,
        height: 200
    },
    sectionHeader:{
        textDecorationLine: "underline",
        fontWeight: "bold",
        fontSize: 16
    },
    textPretty:{
        fontSize: 14,
        fontWeight: "semibold"
    },
    titlePretty:{
        fontSize: 18,
        fontWeight: "bold",
        textDecorationLine: "underline",
    }
})