const LOREM_SHORT = "Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua";
const LOREM_LONG = "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.";
const LOREM_POST = "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Curabitur ac ultrices odio. Nulla at congue diam, at dignissim turpis. Ut vehicula sed velit a faucibus. In feugiat vestibulum velit vel pulvinar. Fusce id mollis ex. Praesent feugiat elementum ex ut suscipit.";
const LOREM_STEP = "Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt. Neque porro quisquam est, qui dolorem ipsum quia dolor sit amet, consectetur, adipisci velit, sed quia non numquam eius modi tempora incidunt ut labore et dolore magnam aliquam quaerat voluptatem.";

const SITE = {
  name: "Foodieland",
  tagline: "Lorem ipsum dolor sit amet, consectetur adipisicing elit,",
  formEndpoint: "",
  social: {
    facebook: "https://www.facebook.com/",
    twitter: "https://twitter.com/",
    instagram: "https://www.instagram.com/"
  }
};

const CATEGORIES = [
  { name: "Breakfast", icon: "breakfast", color: "112,130,70", strength: 0.1 },
  { name: "Vegan",     icon: "vegan",     color: "108,198,63", strength: 0.1 },
  { name: "Meat",      icon: "meat",      color: "204,38,27",  strength: 0.1 },
  { name: "Dessert",   icon: "dessert",   color: "240,158,0",  strength: 0.1 },
  { name: "Lunch",     icon: "lunch",     color: "0,0,0",      strength: 0.05 },
  { name: "Chocolate", icon: "chocolate", color: "0,0,0",      strength: 0.05 }
];

const RECIPES = [
  { id: "wagyu-burger", title: "Big and Juicy Wagyu Beef Cheeseburger", image: "burger", type: "Snack", categories: ["Meat", "Lunch"] },
  { id: "lime-salmon", title: "Fresh Lime Roasted Salmon with Ginger Sauce", image: "salmon", type: "Fish", categories: ["Lunch"] },
  { id: "oatmeal-pancake", title: "Strawberry Oatmeal Pancake with Honey Syrup", image: "honey-pancake", type: "Breakfast", categories: ["Breakfast", "Dessert"] },
  { id: "mayonnaise-salad", title: "Fresh and Healthy Mixed Mayonnaise Salad", image: "mixed-salad", type: "Healthy", categories: ["Lunch"] },
  { id: "chicken-meatballs", title: "Chicken Meatballs with Cream Cheese", image: "meatballs", type: "Meat", categories: ["Meat"], author: "Andreas Paula", thumbTop: 0.46 },
  { id: "fruity-pancake", title: "Fruity Pancake with Orange & Blueberry", image: "orange-pancake", type: "Sweet", categories: ["Breakfast", "Dessert"] },
  { id: "one-pot-chicken", title: "The Best Easy One Pot Chicken and Rice", image: "chicken-rice", type: "Snack", categories: ["Meat", "Lunch"], author: "Andreas Paula", thumbTop: 0.21 },
  { id: "creamy-pasta", title: "The Creamiest Creamy Chicken and Bacon Pasta", image: "pasta", top: 0.456, type: "Noodles", categories: ["Meat", "Lunch"], author: "Andreas Paula", thumbTop: 0.456 },

  { id: "fruit-salad", title: "Mixed Tropical Fruit Salad with Superfood Boosts", image: "fruit-salad", top: 0.1, type: "Healthy", categories: ["Vegan", "Breakfast", "Dessert"] },
  { id: "wagyu-steak-burger", title: "Big and Juicy Wagyu Beef Cheeseburger", image: "steak-fries", type: "Western", categories: ["Meat", "Lunch"] },
  { id: "japanese-fried-rice", title: "Healthy Japanese Fried Rice with Asparagus", heading: "Healthy Japanese Fried Rice", image: "fried-rice", type: "Healthy", categories: ["Lunch"] },
  { id: "walnut-taco", title: "Cauliflower Walnut Vegetarian Taco Meat", image: "taco", type: "Eastern", categories: ["Lunch"] },
  { id: "rainbow-salad", title: "Rainbow Chicken Salad with Almond Honey Mustard Dressing", image: "rainbow-salad", type: "Healthy", categories: ["Meat", "Lunch"] },
  { id: "bbq-sandwiches", title: "Barbeque Spicy Sandwiches with Chips", image: "sandwich", type: "Snack", categories: ["Lunch"] },
  { id: "lettuce-wraps", title: "Firecracker Vegan Lettuce Wraps - Spicy!", image: "lettuce-wraps", type: "Seafood", categories: ["Vegan"] },
  { id: "chicken-ramen", title: "Chicken Ramen Soup with Mushroom", image: "ramen", type: "Japanese", categories: ["Meat", "Lunch"] },

  { id: "chicken-wings", title: "Spicy delicious chicken wings", image: "wings", type: "Chicken", categories: ["Meat"] },
  { id: "bolognaise-ragu", title: "Traditional Bolognaise Ragu", image: "pasta", top: 0.456, type: "Noodles", categories: ["Meat"], author: "Andreas Paula", thumbTop: 0.456 },
  { id: "pork-dumplings", title: "Pork and Chive Chinese Dumplings", image: "dumplings", type: "Snack", categories: ["Meat"], author: "Andreas Paula", thumbTop: 0.375 },
  { id: "chocolate-pancakes", title: "Chocolate Pancake Stack with Strawberries", image: "choco-pancake", type: "Sweet", categories: ["Chocolate", "Dessert", "Breakfast"] }
];

const RECIPE_DEFAULTS = {
  author: "John Smith",
  date: "15 March 2022",
  time: "30 Minutes",
  prep: "15 Minutes",
  cook: "15 Minutes",
  excerpt: LOREM_SHORT,
  intro: LOREM_LONG,
  video: "",
  nutrition: [["Calories", "219.9 kcal"], ["Total Fat", "10.7 g"], ["Protein", "7.9 g"], ["Carbohydrate", "22.3 g"], ["Cholesterol", "37.4 mg"]],
  nutritionNote: "adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
  ingredients: [
    { title: "For main dish", items: Array(5).fill("Lorem ipsum dolor sit amet") },
    { title: "For the sauce", items: Array(3).fill("Lorem ipsum dolor sit amet") }
  ],
  directions: [
    { title: "Lorem ipsum dolor sit amet", text: [LOREM_STEP], image: "cooking", after: [LOREM_STEP] },
    { title: "Lorem ipsum dolor sit amet", text: [LOREM_STEP] },
    { title: "Lorem ipsum dolor sit amet", text: [LOREM_STEP] }
  ]
};

const FEATURED_SLIDES = ["chicken-ramen", "chicken-wings", "wagyu-burger"];
const HOME_RECIPES = ["wagyu-burger", "lime-salmon", "oatmeal-pancake", "mayonnaise-salad", "chicken-meatballs", "AD", "fruity-pancake", "one-pot-chicken", "creamy-pasta"];
const HOME_MORE = ["fruit-salad", "wagyu-steak-burger", "japanese-fried-rice", "walnut-taco", "rainbow-salad", "bbq-sandwiches", "lettuce-wraps", "chicken-ramen"];
const RECOMMENDED = ["fruit-salad", "wagyu-steak-burger", "japanese-fried-rice", "walnut-taco", "rainbow-salad"];
const OTHER_RECIPES = ["chicken-meatballs", "creamy-pasta", "one-pot-chicken", "pork-dumplings"];
const TASTY_RECIPES = ["chicken-meatballs", "bolognaise-ragu", "pork-dumplings"];

const INSTAGRAM_POSTS = [
  { image: "ig-salad", text: "The vegetables dishes need to have certain vitamin for those people" },
  { image: "choco-pancake", text: "Sweet food can bring someone into happiness as long as they don’t eat too much" },
  { image: "ig-onion", text: "What are you doing before start cooking? prepare the tools or ingredients?" },
  { image: "ig-steak", text: "Steak never be wrong, it’s suitable for you who want romantic dinner" }
];

const POSTS = [
  { id: "noodle-lovers", title: "Crochet Projects for Noodle Lovers", image: "ramen", author: "Wade Warren" },
  { id: "vegetarian-recipes", title: "10 Vegetarian Recipes To Eat This Month", image: "fruit-salad", author: "Robert Fox" },
  { id: "professional-chef", title: "Full Guide to Becoming a Professional Chef", image: "chef-fire", author: "Dianne Russell" },
  { id: "vegetarian-lasagna", title: "Simple & Delicious Vegetarian Lasagna", image: "lasagna", author: "Leslie Alexander" },
  { id: "pinto-stew", title: "Plantain and Pinto Stew with Aji Verde", image: "stew", author: "Courtney Henry" },
  { id: "hiring-assistant", title: "We’re Hiring a Communications Assistant!", image: "hiring", author: "Albert Flores" },

  { id: "weeknight-salmon", title: "How to Roast Salmon on a Weeknight", image: "salmon", author: "Wade Warren" },
  { id: "better-burger", title: "Five Small Steps to a Better Burger", image: "burger", author: "Albert Flores" },
  { id: "first-kitchen", title: "Setting Up Your First Kitchen", image: "cooking", author: "Dianne Russell" },
  { id: "pancake-mornings", title: "Slow Mornings and Tall Pancakes", image: "honey-pancake", author: "Leslie Alexander" },
  { id: "dumpling-night", title: "Host a Dumpling Night at Home", image: "dumplings", author: "Courtney Henry" },
  { id: "salad-bowls", title: "Salad Bowls That Fill You Up", image: "mixed-salad", author: "Robert Fox" },
  { id: "onion-basics", title: "Kitchen Basics: Onions, Herbs and Pepper", image: "ig-onion", author: "Wade Warren" },
  { id: "steak-dinner", title: "A Simple Steak Dinner for Two", image: "ig-steak", author: "Albert Flores" },
  { id: "sandwich-guide", title: "The Picnic Sandwich Guide", image: "sandwich", author: "Robert Fox" }
];

const POST_DEFAULTS = {
  date: "12 November 2021",
  excerpt: "Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua enim",
  intro: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Curabitur ac ultrices odio. Nulla at congue diam, at dignissim turpis. Ut vehicula sed velit a faucibus. In feugiat vestibulum velit vel pulvinar.",
  body: [
    { heading: "How did you start out in the food industry?", text: LOREM_POST },
    { heading: "What do you like most about your job?", text: LOREM_POST },
    { heading: "Do you cook at home on your days off?", image: "cooking", text: LOREM_POST },
    { heading: "What would your advice be to young people looking to get their foot in the door?", text: LOREM_POST },
    { quote: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Curabitur ac ultrices odio." },
    { heading: "What is the biggest misconception that people have about being a professional chef?", text: LOREM_POST }
  ]
};
