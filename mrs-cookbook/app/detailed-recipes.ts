export interface Recipe {
    title: string;
    image: string;//will be a URL to the image
    ingredients: string[];
    directions: string[];
}

export const detailedRecipes:Recipe[] = [{
    title: "Deep Dish Pizza",
    image: "../assets/images/deep-dish-pizza.jpg",
    ingredients: [
        "2 1/4 teaspoons active dry yeast",
        "1 1/2 teaspoons white sugar",
        "1 1/8 cup warm water (110 degrees F/45 degrees C)",
        "3 cups all-purpose flour",
        "1/2 cup corn oil",
        "1 1/2 teaspoons kosher salt",
        "butter as needed, for greasing",
    ],
    directions: [
        "Dissolve yeast and sugar in warm water in a bowl. Let stand until yeast softens and begins to form a creamy foam, 5 to 10 minutes",
        "Combine yeast mixture, flour, corn oil, and kosher salt in a large stand mixer fitted with the dough hook; knead until dough holds together but is still slightly sticky, about 2 minutes.",
        "Form dough into a ball and transfer to a buttered bowl. Turn to coat dough with butter, then cover the bowl with a towel and let rise in a warm place until doubled in volume, about 6 hours.",
        "Punch down dough and let rest for 10 to 15 minutes. Press dough into a 10-inch deep-dish pizza pan.",
        "To make the pizza, Add cheese, toppings, and tomatoes that you've flavored with garlic, basil, oregano, etc. Bake the pizza in an oven preheated to 450 degrees F (230 degrees C) for about 30 minutes, depending on your oven. You can prebake the crust for 10-15 minutes before adding toppings if desired.",
        "Enjoy!"
    ]
},
    {

        title: "Mac and Cheese For One",
        image: "../assets/images/mac-and-cheese.jpg",
        ingredients:[
            "1 cup pasta (4 oz macaroni)",
            "2 tbsp butter",
            "1/8 cup flour",
            "1/8 tsp onion powder",
            "pinch of salt",
            "1/4 tsp pepper",
            "1 cup whole milk",
            "1 cup shredded white cheddar cheese"
        ],
        directions: [
            "Shred your cheese and set aside.",
            "Boil your pasta according to the package instructions.",
            "While the pasta is cooking, melt the butter in a small saucepan over medium heat.",
            "Add flour, onion powder, salt, and pepper to the melted butter and stir until combined.",
            "Slowly stir in milk",
            "Heat milk mixture until it boils, whisking constantly.",
            "Cook for another 5-6 minutes until it thickens",
            "Remove sauce mixture from heat and stir in shredded cheese until smooth.",
            "Stir in pasta until coated.",
            "Enjoy!"

        ]
    },
    {
        title: "Pineapple Upside Down Cake",
        image: "../assets/images/pineapple-upside-down-cake.jpg",
        ingredients:[
            "1/4 cup salted butter",
            "1 20 oz can of pineapple slices, drained and juice reserved",
            "12 maraschino cherries",
            "1 1/3 cup all-purpose flour",
            "1 teaspoon baking powder",
            "1/2 teaspoon salt",
            "1/4 cup unsalted butter, softened",
            "1/2 cup granulated sugar",
            "3/4 cup brown sugar",
            "1 large egg, room temperature",
            "1/4 cup sour cream",
            "1/4 cup pineapple juice",
            "1 teaspoon vanilla extract",
            "1/4 cup milk"
        ],
        directions:[
            "Preheat the oven to 350 degrees Fahrenheit and spray a 9-inch cake pan with pan spray",
            "Prepare the topping by mixing ½ cup brown sugar, with ¼ cup salted butter, and spread evenly in the bottom of the cake pan.",
            "Press 1 (20-ounce can) sliced pineapple, slices between a few layers of paper towels to remove any excess moisture from them. Arrange the pineapple slices in the bottom of the cake pan and along the sides. Place the 12 maraschino cherries in the center of the pineapples and between them. ",
            "Prepare the cake batter by whisking 1 ⅓ cup all-purpose flour, 1 teaspoon baking powder, and ½ teaspoon salt together in a small bowl. In a large bowl, beat ¼ cup unsalted butter, with ½ cup granulated sugar and ¼ cup brown sugar, for 2-3 minutes, until well combined.",
            "Add 1 large egg,¼ cup sour cream, ¼ cup milk, and ¼ cup pineapple juice, and beat until just combined. Add the dry ingredients and mix until just combined.",
            "Spread the cake batter evenly on top of the pineapple slices. Bake for 45-50 minutes or until golden brown and a toothpick comes out clean from the center",
            "Let the cake cool for 10-15 minutes before inverting it on a plate or cake stand. ",
            "Enjoy!"
        ]
    }
];