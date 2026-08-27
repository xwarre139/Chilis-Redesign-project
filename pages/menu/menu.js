const menuItems = [
    {
        id:"classic",
        type:"breakfast",
        name:"Classic Breakfast",
        price:11.99,
        description:"Two fresh eggs cooked your way, toasted bread, and your choice of crispy bacon, sausage, or smoked ham",
        contains:"eggs, wheat(bread), pork, milk(butter).",
        MayContain:"soy.",
        cals:"550-850",
        kids:false,
        pairsWith:["coffee", "juice", "tea"]
        

    },
    {
        id:"double-egg",
        type:"breakfast",
        name:"Double Egg Breakfast",
        price:3.49,
        description:"Two farm-fresh eggs cooked to your preference",
        contains:"eggs",
        cals:"140-220",
        kids:false,
        pairsWith:["coffee", "juice", "tea"]
        
    },
    {
        id:"half classic",
        type:"breakfast",
        name:"Half Classic",
        price:8.49,
        description:"One fresh egg, toasted bread, and your choice of crispy bacon, sausage, or smoked ham.",
        contains:"eggs, wheat (toast), milk (butter), pork.",
        MayContain:"soy.",
        cals:"350-550",
        kids:false,
        pairsWith:["coffee", "juice", "tea"]
    },
    {
        id:"pancake",
        type:"breakfast",
        name:"Pancake Breakfast",
        price:7.99,    
        description:"One oversized fluffy buttermilk pancake served with whipped butter and maple syrup",
        contains:"wheat,eggs,milk",
        cals:"600-850",
        kids:false,
        pairsWith:["juice", "coffee", "tea"]
    },
    {
        id:"double-pancake",
        type:"breakfast",
        name:"Double Pancake Breakfast",
        price:12.99,
        description:"Two oversized fluffy buttermilk pancakes served with whipped butter and maple syrup",
        contains:"wheat,eggs,milk",
        cals:"1,000-1,400",
        kids:false,
        pairsWith:["juice", "coffee", "tea"]
    },
    {
        id:"coffee",
        type:"beverage",
        name:"Coffee",
        price:3.49,
        amount:"12oz",
        description:"Freshly brewed regular or decaf coffee with complimentary refills",
        contains:"Coffee grounds",
        cals:"5-10",
        kids:false,
        pairsWith:[""]
    },
    {
        id:"milk",
        type:"beverage",
        name:"Milk (white or chocolate)",
        price:3.49,
        amount:"12oz",
        description:"Cold white or chocolate milk served in a kid-sized cup",
        contains:"Dairy",
        cals:"100-160",
        kids:false,
        pairsWith:[""]
    },
    {
        id:"hot chocolate",
        type:"beverage",
        name:"Hot Chocolate",
        price:3.99,
        amount:"12oz",
        description:"Rich, creamy hot chocolate topped with whipped cream",
        contains:"Milk, dairy, soy",
        cals:"200-350",
        kids:false,
        pairsWith:[""]
    },
    {
        id:"lemonade",
        type:"beverage",
        name:"Lemonade",
        price:3.99,
        amount:"12oz",
        description:"Refreshing lemonade made with lemon juice, water, and sugar. Free refills",
        contains:"No major allergens",
        cals:"150-250",
        kids:false,
        pairsWith:[""]
    },
    {
        id:"juice",
        type:"beverage",
        name:"Juice (orange, grape, apple, or cranberry)",
        price:3.99,
        amount:"12oz",
        description:"Choose from orange, apple, grape, or cranberry juice. Made from fruit juice concentrates",
        contains:"No major allergens",
        cals:"100-180",
        kids:false,
        pairsWith:[""]
    },
    {
        id:"churros",
        type:"dessert",
        name:"Churros",
        price:[
            {NumOfFood:1, Price:2.49},
            {NumOfFood:2, Price:4.49},
            {NumOfFood:4, Price:7.99},
            {NumOfFood:8, Price:14.99}
        ],
        description:"One, Two, Four, or Eight warm churro(s) coated in cinnamon sugar. Served with chocolate dipping sauce upon request",
        contains:"wheat. Chocolate sauce contains milk and soy",
        cals:"150-2,000",
        kids:false,
        pairsWith:[""]
    },
    {
        id:"cinnamon breakfast cake",
        type:"dessert",
        name:"Cinnamon Breakfast Cake",
        price:[
            {SizeOfFood:"Small", price:6.99},
            {SizeOfFood:"Large", price:7.99}
        ],
        description:"Warm cinnamon breakfast cake topped with vanilla glaze and served with whipped butter",
        contains:"wheat, eggs, milk",
        cals:"450-700",
        kids:false,
        pairsWith:[""]
    },
    {
        id:"classic breakfast",
        type:"breakfast",
        name:"Classic Breakfast kids",
        price:5.99,
        description:"One fresh egg, half a slice of toasted bread, and your choice of crispy bacon, sausage, or smoked ham",
        contains:"eggs, wheat (toast), milk (butter), pork",
        MayContain:"Soy",
        cals:"300-450",
        kids:true,
        pairsWith:[""]
    },
    {
        id:"egg & choice of meat",
        type:"breakfast",
        name:"Egg & Choice of Meat Breakfast",
        price:4.99,
        description:"One fresh egg served with your choice of crispy bacon, sausage, or smoked ham",
        contains:"egg, pork",
        cals:"250-400",
        kids:true,
        pairsWith:[""]
    },
    {
        id:"French Toast",
        type:"breakfast",
        name:"French Toast Breakfast",
        price:[
            {NumOfFood:2, price:4.99},
            {NumOfFood:4, price:6.99}
        ],
        description:"Two or Four golden French toast sticks served with butter and maple syrup",
        contains:"wheat, eggs, milk",
        cals:"250-700",
        kids:true,
        pairsWith:[""]
    },
    {
        id:"milk",
        type:"beverage",
        name:"Milk (white or chocolate) kids",
        price:2.49,
        amount:"8oz",
        description:"Cold white or chocolate milk served in a kid-sized cup",
        contains:"milk",
        cals:"100-160",
        kids:true,
        pairsWith:[""]
    },
    {
        id:"juice",
        type:"beverage",
        name:"Juices kids",
        price:2.49,
        amount:"8oz",
        description:"Choose from orange, apple, grape, or cranberry juice. Made from fruit juice concentrates",
        contains:"No major allergens",
        cals:"100-180",
        kids:true,
        pairsWith:[""]
    },
    {
        id:"hot chocolate",
        type:"beverage",
        name:"Hot Chocolate kids",
        price:2.99,
        amount:"8oz",
        description:"Rich, creamy hot chocolate topped with whipped cream",
        contains:"milk",
        cals:"200-350",
        kids:true,
        pairsWith:[""]
    },
    {
        id:"Mini Churros",
        type:"dessert",
        name:"mini churros (1 or 2)",
        price:[
            {NumOfFood:1, price:1.99},
            {NumOfFood:2, price:3.49}
        ],
        description:"One or Two bite-sized churro(s) coated in cinnamon sugar and served with chocolate dipping sauce",
        contains:"wheat. Chocolate sauce contains milk and soy",
        cals:"80-300",
        kids:true,
        pairsWith:[""]
    },
    {
        id:"burger",
        type:"lunch",
        name:"Old Time Burger",
        price:12.99,
        description:"Classic beef burger topped with cheddar cheese, pickles, lettuce, tomato, diced red onions, and mustard. Served with seasoned fries.",
        contains:"wheat(bun), milk(cheese), eggs(mayonnaise),soy.",
        MayContain:"sesame (bun), cross-contact with other allergens from the kitchen",
        cals:"850-1,270",
        kids:false,
        pairsWith:[""]
    },
    {
        id:"cripers",
        type:"lunch",
        name:"Chicken Crispers",
        price:13.99,
        description:"Crispy chicken tenders served with your choice of dipping sauce and seasoned fries.",
        contains:"wheat (breading), milk (breading/batter), eggs (breading), soy.",
        MayContain:"cross-contact with other allergens from the fryer and kitchen preparation areas",
        cals:"1,080-1,420",
        kids:false,
        pairsWith:[""]
    },
    {
        id:"bacon ranch",
        type:"lunch",
        name:"Bacon Ranch Quesadilla",
        price:14.99,
        description:"A grilled flour tortilla filled with crispy bacon, melted cheese, and creamy ranch dressing. Served with a side of salsa and sour cream.",
        contains:"wheat(tortilla),milk(cheese,ranch,sour cream),eggs(ranch),soy",
        MayContain:"cross-contact with gluten, dairy, and other allergens from shared cooking surfaces",
        cals:"900-1200",
        kids:false,
        pairsWith:["lemonade", "iced tea", "soda"]
    },
    {
        id:"southwest chicken",
        type:"lunch",
        name:"Southwest Chicken Bowl",
        price:16.59,
        description:"Grilled chicken served over seasoned rice with black beans, corn, fresh salsa, shredded cheese, avocado, and a drizzle of southwest ranch. Served as a hearty Tex-Mex inspired bowl",
        contains:"milk (cheese, southwest ranch), wheat (possible seasoning/sauce ingredients), eggs (ranch dressing), soy (possible sauces/seasonings).",
        MayContain:"cross-contact with gluten, dairy, and other allergens from shared kitchen equipment",
        cals:"880",
        kids:false,
        pairsWith:[""]
    },
    {
        id:"chicken caesar",
        type:"lunch",
        name:"Chicken Caesar Salad",
        price:16.59,
        description:"Grilled chicken breast served over crisp romaine lettuce with shredded Parmesan cheese, seasoned croutons, and creamy Caesar dressing",
        contains:"milk (Parmesan cheese, Caesar dressing), wheat (croutons), eggs (Caesar dressing), fish (traditional Caesar dressing may contain anchovies), soy (possible dressing ingredients).",
        MayContain:"cross-contact with gluten, dairy, and other allergens from shared kitchen preparation areas",
        cals:"540",
        kids:false,
        pairsWith:[""]
    },
    {
        id:"soft drinks",
        type:"Beverage",
        name:"Soft Drinks",
        price:3.39,
        amount:"16oz",
        description:"Choose from classic fountain favorites such as Coca-Cola, Diet Coke, Sprite, Dr Pepper, or other available soft drinks. Served chilled over ice",
        contains:"Depends on drink choice. Most soft drinks contain carbonated water, sweeteners, and flavorings",
        cals:"caffeine (cola drinks), artificial sweeteners (diet drinks).",
        kids:false,
        pairsWith:[""]
    },
    {
        id:"iced tea",
        type:"Beverage",
        name:"Iced Tea",
        price:3.79,
        amount:"12oz",
        description:"Freshly brewed black tea served chilled over ice. Available sweetened or unsweetened",
        contains:"No major food allergens",
        cals:"100",
        kids:false,
        pairsWith:[""]
    },
    {
        id:"dragonfruit lemonade",
        type:"beverage",
        name:"Dragonfruit Lemonage",
        price:4.99,
        amount:"12oz",
        description:"A refreshing blend of fresh lemonade and sweet dragonfruit flavor, served chilled over ice with a vibrant tropical taste",
        contains:"No major food allergens",
        cals:"180-280",
        kids:false,
        pairsWith:[""]
    },
    {
        id:"blackberry ice tea",
        type:"beverage",
        name:"Blackberry Ice Tea",
        price:3.79,
        amount:"12oz",
        description:"Freshly brewed iced tea blended with sweet blackberry flavor and served chilled over ice for a refreshing fruity twist",
        contains:"No major food allergens",
        cals:"80",
        kids:false,
        pairsWith:[""]
    },
    {
        id:"double fudge chocolate cake",
        type:"dessert",
        name:"Double Fudge Chocolate Cake",
        price:8.99,
        description:" A rich, moist chocolate cake layered with creamy chocolate fudge filling and topped with a decadent chocolate frosting. Served as a generous dessert slice",
        contains:"milk (fudge filling, frosting), eggs (cake), wheat (flour), soy (chocolate/frosting ingredients).",
        MayContain:"tree nuts or peanuts depending on chocolate/facility ingredients. Cross-contact with other allergens is possible in the kitchen",
        cals:"900-1,300",
        kids:false,
        pairsWith:[""]
    },
    {
        id:"cookies",
        type:"dessert",
        name:"Cookies",
        price:4.99,
        description:"Two warm, freshly baked chocolate chip cookies filled with sweet chocolate chips and served as a shareable dessert",
        contains:"wheat (flour), milk (butter/chocolate chips), eggs, soy (chocolate chips).",
        MayContain:"peanuts and tree nuts depending on chocolate and facility ingredients. Cross-contact with other allergens is possible",
        cals:"400-700",
        kids:false,
        pairsWith:[""]
    },
    {
        id:"chicken strips",
        type:"lunch",
        name:"Chicken Strips kids (1,3,5)",
        price:[
            {NumOfFood:1, price:5.49},
            {NumOfFood:3, price:6.99},
            {NumOfFood:5, price:8.49}
        ],
        description:"Crispy hand-breaded chicken strips served with your choice of dipping sauce and a kid-sized side such as fries, fruit, or vegetables",
        contains:"wheat (breading), milk (breading/batter), eggs (breading), soy (seasoning/sauce ingredients).",
        MayContain:"cross-contact with gluten, dairy, eggs, and other allergens from shared fryer oil and kitchen equipment",
        cals:"250-1,100",
        kids:true,
        pairsWith:[""]
    },
    {
        id:"hot dog",
        type:"lunch",
        name:"Hot Dog",
        price:5.99,
        description:"A grilled all-beef hot dog served on a soft toasted bun with ketchup and mustard. Served with a kid-sized side such as fries, fruit, or vegetables",
        contains:"wheat (bun), soy (possible hot dog ingredients/bun), milk (possible bun ingredients).",
        MayContain:"cross-contact with gluten and other allergens from shared cooking surfaces",
        cals:"450-700",
        kids:true,
        pairsWith:[""]
    },
    {
        id:"classic burger",
        type:"lunch",
        name:"Classic Burger kids",
        price:6.99,
        description:"A kid-sized grilled beef patty served on a toasted bun with lettuce, tomato, pickles, and your choice of ketchup or mustard. Served with a kid-sized side such as fries, fruit, or vegetables",
        contains:"wheat (bun), milk (optional cheese), soy (possible bun/seasoning ingredients).",
        MayContain:"eggs (if mayonnaise is added), sesame (bun), and cross-contact with other allergens from shared cooking surfaces",
        cals:"500-800",
        kids:true,
        pairsWith:[""]
    },
    {
        id:"lemonade",
        type:"beverage",
        name:"Lemonade kids",
        price:2.49,
        amount:"8oz",
        description:"A refreshing blend of lemon juice, water, and sugar served chilled over ice in a kid-sized cup",
        contains:"No major food allergens",
        cals:"120-180",
        kids:true,
        pairsWith:[""]
    },
    {
        id:"soft drinks",
        type:"beverage",
        name:"Soft Drinks kids",
        price:1.99,
        amount:"8oz",
        description:"A kid-sized fountain drink served chilled over ice. Choose from favorites such as Coca-Cola, Sprite, Dr Pepper, or other available soft drinks",
        contains:"Depends on drink choice. Most contain carbonated water, sweeteners, and flavorings",
        MayContain:"caffeine (cola drinks), artificial sweeteners (diet drinks).",
        cals:"0-120",
        kids:true,
        pairsWith:[""]
    },
    {
        id:"mini ice cream",
        type:"dessert",
        name:"Mini Ice Cream",
        price:2.99,
        description:"A small scoop of creamy vanilla ice cream served in a cup. Available with optional chocolate or caramel drizzle",
        contains:"milk (ice cream), eggs (ice cream base).",
        MayContain:"soy (chocolate toppings), peanuts and tree nuts depending on toppings and facility ingredients. Cross-contact with other allergens is possible",
        cals:"150-300",
        kids:true,
        pairsWith:[""]
    },
    {
        id:"classic sirloin",
        type:"dinner",
        name:"Classic Sirloin",
        price:[
            {SizeOfFood:"8oz", price:18.99},
            {SizeOfFood:"12oz", price:23.99},
            {SizeOfFood:"16oz", price:28.99}
        ],
        description:"A tender grilled sirloin steak seasoned with signature spices and cooked to your preference. Served with your choice of side, such as mashed potatoes, fries, or steamed vegetables",
        contains:"Possible milk (butter used on steak or sides) Possible soy (seasonings/marinades)",
        MayContain:"Cross-contact with wheat, dairy, soy, and other allergens from shared grills and kitchen equipment",
        cals:"600-1,500",
        kids:false,
        pairsWith:[""]
    },
    {
        id:"baby back ribs",
        type:"dinner",
        name:"Baby Back Ribs",
        price:[
            {SizeOfFood:"half rack", price:21.89},
            {SizeOfFood:"full rack", price:27.29}
        ],
        description:"Slow-cooked pork ribs brushed with a smoky barbecue sauce and grilled until tender. Served with your choice of sides, such as fries, coleslaw, or corn on the cob",
        contains:"Soy (possible in barbecue sauce) Wheat (possible in barbecue sauce or seasoning) Possible milk (butter used on sides)",
        MayContain:"Cross-contact with gluten, dairy, soy, and other allergens from shared grills and kitchen equipment",
        cals:"1,130-2,160",
        kids:false,
        pairsWith:[""]
    },
    {
        id:"cajun chicken pasa",
        type:"dinner",
        name:"Cajun Chicken Pasa",
        price:18.59,
        description:"Grilled chicken breast tossed with penne pasta in a creamy Cajun Alfredo sauce with bell peppers, onions, and Cajun spices. Served with Parmesan cheese on top",
        contains:"Wheat (pasta) Milk (Alfredo sauce, Parmesan cheese, cream) Eggs (possible in pasta) Soy (possible in sauce/seasonings)",
        MayContain:"Cross-contact with gluten, dairy, soy, and other allergens from shared kitchen equipment",
        cals:"1,070-1,390",
        kids:false,
        pairsWith:[""]
    },
    {
        id:"santa fe chicken",
        type:"dinner",
        name:"Santa Fe Chicken",
        price:17.99,
        description:"Grilled chicken breast topped with melted cheese, avocado slices, tomatoes, green onions, and a Santa Fe sauce. Served with your choice of side, such as rice, mashed potatoes, or vegetables",
        contains:"Milk (cheese, possible sauce ingredients) Soy (possible in sauces/seasonings) Possible eggs (if sauce contains mayonnaise-based ingredients)",
        MayContain:"Cross-contact with wheat, dairy, soy, and other allergens from shared grills and kitchen equipment",
        cals:"900-1,300",
        kids:false,
        pairsWith:[""]
    },
    {
        id:"ancho salmon",
        type:"dinner",
        name:"Ancho Salmon",
        price:22.59,
        description:"A grilled salmon fillet seasoned with ancho chili spices and topped with a flavorful ancho sauce. Served with your choice of side, such as rice, steamed vegetables, or mashed potatoes",
        contains:"Fish (salmon) Milk (possible butter used on salmon or sides) Soy (possible in sauces/seasonings)",
        MayContain:"Cross-contact with shellfish, wheat, dairy, soy, and other allergens from shared cooking surfaces",
        cals:"590",
        kids:false,
        pairsWith:[""]
    },
    {
        id:"strawberry lemonade",
        type:"beverage",
        name:"Strawberry Lemonade",
        price:3.79,
        amount:"12oz",
        description:"Cold, bold and thirst-quenching lemonade juiced up with real strawberries.",
        contains:"Depends on drink choice. Most contain carbonated water, sweeteners, and flavorings",
        MayContain:"Caffeine (cola drinks), artificial sweeteners (diet drinks).",
        cals:"240",
        kids:false,
        pairsWith:[""]
    },
    {
        id:"watermelon ice tea",
        type:"beverage",
        name:"Watermelon Ice Tea",
        price:4.49,
        amount:"12oz",
        description:"Freshly brewed iced tea blended with sweet watermelon flavor and served chilled over ice",
        contains:"Brewed black tea, water, watermelon flavor/purée, and sugar if sweetened",
        MayContain:"Caffeine. No major food allergens. Cross-contact is possible from shared drink equipment",
        cals:"20-220",
        kids:false,
        pairsWith:[""]
    },
    {
        id:"dragonfruit ice tea",
        type:"beverage",
        name:"Dragonfruit Ice Tea",
        price:4.49,
        amount:"12oz",
        description:"Freshly brewed iced tea blended with sweet dragonfruit flavor and served chilled over ice for a refreshing tropical drink",
        contains:"Brewed black tea, water, dragonfruit flavor/purée, and sugar if sweetened",
        MayContain:"Caffeine. No major food allergens. Cross-contact is possible from shared drink equipment",
        cals:"20-220",
        kids:false,
        pairsWith:[""]
    },
    {
        id:"creme brulee",
        type:"dessert",
        name:"Creme Brulee",
        price:8.99,
        description:" A rich, creamy vanilla custard topped with a thin layer of caramelized sugar for a crisp, golden finish",
        contains:"Milk (heavy cream), eggs, and sugar",
        MayContain:"Soy or tree nuts depending on flavorings or garnish. Cross-contact with other allergens is possible",
        cals:"450-700",
        kids:false,
        pairsWith:[""]
    },
    {
        id:"pizookie",
        type:"dessert",
        name:"Pizookie",
        price:9.99,
        description:"A warm, oversized chocolate chip cookie baked in a skillet and topped with a scoop of vanilla ice cream and chocolate drizzle",
        contains:"Wheat (flour), milk (butter, chocolate, ice cream), eggs, and soy (chocolate).",
        MayContain:"Peanuts and tree nuts depending on the chocolate, toppings, or shared preparation equipment",
        cals:"900-1,300",
        kids:false,
        pairsWith:[""]
    },
    {
        id:"mini sirloin",
        type:"Dinner",
        name:"Mini Sirloin",
        price:9.99,
        description:"A tender, grilled mini sirloin steak seasoned with signature spices and cooked to your preference. Served with a kid-sized choice of side, such as fries, mashed potatoes, or steamed vegetables",
        contains:"Possible milk (butter used on steak or sides) Possible soy (seasonings)",
        MayContain:"Wheat, dairy, soy, and other allergens due to shared grills and kitchen equipment",
        cals:"450-700",
        kids:true,
        pairsWith:[""]
    },
    {
        id:"mini ribs",
        type:"dinner",
        name:"Mini Ribs",
        price:9.99,
        description:"A kid-sized portion of tender, slow-cooked baby back ribs brushed with smoky barbecue sauce. Served with a choice of kid-sized side, such as fries, mashed potatoes, or steamed vegetables",
        contains:"Soy (possible in barbecue sauce) Wheat (possible in barbecue sauce or seasoning) Possible milk (butter used on sides)",
        MayContain:"Wheat, dairy, soy, and other allergens from shared grills, fryers, and kitchen equipment",
        cals:"500-800",
        kids:true,
        pairsWith:[""]
    },
    {
        id:"mini tacos",
        type:"dinner",
        name:"Mini Tacos",
        price:[
            {NumOfFood:1, price:4.99},
            {NumOfFood:2, price:6.49},
            {NumOfFood:3, price:7.99}
        ],
        description:"Small, crispy tacos filled with seasoned ground beef, shredded lettuce, and cheddar cheese, served with salsa and a kid-sized side",
        contains:"Milk (cheddar cheese) Wheat (if flour tortillas are used) Soy (possible in seasoned meat/tortillas)",
        MayContain:"Wheat, milk, soy, and other allergens from shared cooking surfaces. Corn tortillas can be used instead of flour, but cross-contact with wheat is still possible",
        cals:"180-700",
        kids:true,
        pairsWith:[""]
    },
];

/* theme switch */
/* 
function switchTheme(){
    document.body.classList.toggle("dark-mode")
} */

/* menu cards */

/* this is for the images */

function getMenuImage(item) {

    if (item.image) {
        return item.image;
    }
}


function formatMenuPrice(price) {
    /* if the price is an array it will say Starting at $ then the price but if its not then it will just be the $ then price */
    if (Array.isArray(price)) {
        return "Starting at $" + Number(price[0].price).toFixed(2);
    }

    return "$" + Number(price).toFixed(2);
}


function getFoodContainer(type) {

    if (!type) {
        return null;
    }
    /* the type.toLowerCase() is if I forgot to put the types in lower case if I made a typo it wont break the code */
    switch (type.toLowerCase()) {

        case "breakfast":
            return document.getElementById("BreakfastFoodDiv");

        case "lunch":
            return document.getElementById("LunchFoodDiv");

        case "dinner":
            return document.getElementById("DinnerFoodDiv");

        case "beverage":
            return document.getElementById("BeveragesFoodDiv");

        case "dessert":
            return document.getElementById("DessertFoodDiv");

        default:
            return null;
    }
    /* it checks what the type is and sorts it if it does not have a type it wont sort */
}


function createFoodCard(item) {

    const card = document.createElement("article");
    card.className = "food-card";

    /* this is to create the food card */


    /* img */

    const image = document.createElement("img");

    image.className = "food-card-image";

    /* since my code does not have a img section yet for all the foods it uses the hero img as the placeholder */

    image.src = item.image || "../../images/hero-img.png";

    image.alt = item.name;

    image.onerror = function () {
        this.src = "../../images/hero-img.png";
    };


    /* content */

    const content = document.createElement("div");

    content.className = "food-card-content";

    /* for the content of the food cards */


    /* name */

    const name = document.createElement("h3");

    name.className = "food-card-name";

    name.textContent = item.name;


    /* description */

    const description = document.createElement("p");

    description.className = "food-card-description";

    description.textContent = item.description || "";


    /* cals */

    const calories = document.createElement("p");

    calories.className = "food-card-calories";

    if (item.cals) {
        calories.textContent = item.cals + " Cal.";
    }


    /* price */

    const price = document.createElement("p");

    price.className = "food-card-price";

    price.textContent = formatMenuPrice(item.price);


    /* add button */

    const button = document.createElement("button");

    button.className = "food-card-button";

    button.textContent = "ADD TO ORDER";


    button.addEventListener("click", function () {

        if (typeof addToCart === "function") {

            addToCart(item.id);

        } else {

            console.error("addToCart() was not found.");

        }

    });


    /* everything together */

    content.appendChild(name);
    content.appendChild(description);

    if (item.cals) {
        content.appendChild(calories);
    }

    content.appendChild(price);
    content.appendChild(button);


    card.appendChild(image);
    card.appendChild(content);


    return card;
}

/* this is to update the number for the cart everytime something is added to the cart */

let count = 0;

function amountOfItems(){
    const Num = document.getElementById("numForCart");
    const buttons = document.querySelectorAll(".food-card-button");

    buttons.forEach(button => {
        button.addEventListener('click', ()=>{
            count++;
            Num.textContent = count;
        })
    })

}


function renderMenu() {

    console.log("Rendering menu...");

    /*
        this makes sure menuItems exists.
    */

    if (typeof menuItems === "undefined") {

        console.error(
            "menuItems is undefined. Make sure menu-data.js is loaded before menu.js."
        );

        return;
    }


    console.log("Total menu items:", menuItems.length);


    /*
        Get all five sections.
    */

    const sections = {

        breakfast: document.getElementById("BreakfastFoodDiv"),

        lunch: document.getElementById("LunchFoodDiv"),

        dinner: document.getElementById("DinnerFoodDiv"),

        beverage: document.getElementById("BeveragesFoodDiv"),

        dessert: document.getElementById("DessertFoodDiv")

    };


    /*completely empty the sections first.*/

    Object.values(sections).forEach(function (section) {

        if (section) {
            section.innerHTML = "";
        }

    });


    /*goes through every menu item.*/

    for (let i = 0; i < menuItems.length; i++) {

        const item = menuItems[i];


        if (!item.type) {

            console.warn(
                "Menu item has no type:",
                item.name
            );

            continue;
        }


        const type = item.type.toLowerCase();


        const container = sections[type];


        /*If the type doesn't match one of the five categories, skip it instead of breaking the entire menu.*/

        if (!container) {

            console.warn(
                "No section found for:",
                item.name,
                "type:",
                item.type
            );

            continue;
        }


        /*creates a new card for this item.*/

        const card = createFoodCard(item);


        /*add it to the category.*/

        container.appendChild(card);

    }


    /*Counts how many cards were created.*/

    console.log(
        "Cards created:",
        document.querySelectorAll(".food-card").length
    );
}


/*Wait until HTML is loaded.*/

document.addEventListener("DOMContentLoaded", function () {

    renderMenu();

});