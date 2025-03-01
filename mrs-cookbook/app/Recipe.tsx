import {View, Text, StyleSheet, Image} from "react-native";
import {NativeStackScreenProps} from "@react-navigation/native-stack";
import {RootStackParamList} from "@/app/index";
import {detailedRecipes} from "@/app/detailed-recipes";
interface RecipeScreenProps extends NativeStackScreenProps<RootStackParamList, "Recipe">{}


export default function RecipeScreen({route}:RecipeScreenProps)
{
    const {title} = route.params;
    return(
        <View>
            {detailedRecipes.map((recipe) => {

                if(recipe.title === title)
                {
                    return(
                        <View>
                            <Text>{recipe.title}</Text>
                            <Image source={require(`${recipe.image}`)}></Image>
                            <Text>{recipe.ingredients}</Text>
                            <Text>{recipe.directions}</Text>
                        </View>
                    );
                }
            }
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 50,
    },
    item: {
        padding: 20,
        fontSize: 15,
        marginTop: 5,
    }
})