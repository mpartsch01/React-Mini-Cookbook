import {createNativeStackNavigator} from "@react-navigation/native-stack";
import HomeScreen from "@/app/Home";
import RecipeScreen from "@/app/Recipe";


export type RootStackParamList = {
    Home: undefined;
    Recipe: { title: string };
}


const Stack = createNativeStackNavigator<RootStackParamList>();//needs a params list so it knows what screens are available


export default function Index()
{
    return (
        <Stack.Navigator>
            <Stack.Screen name={"Home"} component={HomeScreen} />{/*name is the name of the screen, component is the component that will be rendered. doesn't matter the order, just needs to be registered in a navigator*/}
            <Stack.Screen name={"Recipe"} component={RecipeScreen} />
        </Stack.Navigator>
    );
}
