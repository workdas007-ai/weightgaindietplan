// Kerala Meal Database
const keralaMeals = {
    breakfast: {
        vegetarian: [
            { name: 'Puttu + Kadala Curry', calories: 450 },
            { name: 'Appam + Vegetable Stew', calories: 400 },
            { name: 'Idiyappam + Kadala Curry', calories: 420 },
            { name: 'Dosa + Sambar + Coconut Chutney', calories: 380 },
            { name: 'Idli (4) + Sambar + Chutney', calories: 350 },
            { name: 'Upma + Banana', calories: 400 },
            { name: 'Puttu + Parippu Curry', calories: 430 },
            { name: 'Wheat Dosa + Coconut Chutney', calories: 390 },
            { name: 'Vellayappam + Kerala Egg Curry (veg)', calories: 410 },
            { name: 'Pathiri + Vegetable Kurma', calories: 440 },
        ],
        nonVegetarian: [
            { name: 'Appam + Egg Curry', calories: 480 },
            { name: 'Puttu + Egg Roast', calories: 490 },
            { name: 'Idiyappam + Chicken Stew', calories: 520 },
            { name: 'Dosa + Chicken Curry', calories: 510 },
            { name: 'Appam + Fish Moilee', calories: 500 },
            { name: 'Puttu + Chicken Fry', calories: 540 },
            { name: 'Idli + Egg Curry', calories: 450 },
            { name: 'Pathiri + Chicken Curry', calories: 550 },
            { name: 'Vellayappam + Beef Fry', calories: 580 },
            { name: 'Poori + Egg Masala', calories: 490 },
        ]
    },
    lunch: {
        vegetarian: [
            { name: 'Rice + Sambar + Avial + Thoran + Papadam', calories: 650 },
            { name: 'Rice + Rasam + Cabbage Thoran + Mezhukkupuratti', calories: 600 },
            { name: 'Rice + Kadala Curry + Erissery + Pachadi', calories: 680 },
            { name: 'Ghee Rice + Vegetable Kurma + Raita', calories: 700 },
            { name: 'Rice + Dal Fry + Beans Mezhukkupuratti + Pachadi', calories: 620 },
            { name: 'Biryani Rice + Raita + Salad', calories: 720 },
            { name: 'Rice + Pulissery + Olan + Thoran', calories: 640 },
            { name: 'Rice + Sambar + Beetroot Pachadi + Papadam', calories: 610 },
            { name: 'Tapioca + Kadala Curry + Coconut Chutney', calories: 580 },
            { name: 'Rice + Kalan + Thoran + Pulissery', calories: 660 },
        ],
        nonVegetarian: [
            { name: 'Rice + Fish Curry + Avial + Thoran', calories: 750 },
            { name: 'Rice + Chicken Curry + Thoran + Papadam', calories: 780 },
            { name: 'Rice + Beef Fry + Sambar + Cabbage Thoran', calories: 820 },
            { name: 'Rice + Fish Fry + Rasam + Beans Mezhukkupuratti', calories: 740 },
            { name: 'Chicken Biryani + Raita + Pickle', calories: 850 },
            { name: 'Rice + Karimeen Pollichathu + Thoran + Sambar', calories: 790 },
            { name: 'Rice + Prawn Curry + Avial + Pachadi', calories: 770 },
            { name: 'Rice + Mutton Curry + Thoran + Papadam', calories: 860 },
            { name: 'Fish Biryani + Raita + Salad', calories: 820 },
            { name: 'Rice + Duck Roast + Sambar + Thoran', calories: 840 },
        ]
    },
    dinner: {
        vegetarian: [
            { name: 'Rice + Sambar + Thoran + Pachadi', calories: 600 },
            { name: 'Chapati (4) + Vegetable Kurma + Raita', calories: 620 },
            { name: 'Rice + Rasam + Avial + Papadam', calories: 580 },
            { name: 'Rice + Dal + Cabbage Thoran', calories: 560 },
            { name: 'Parotta (2) + Vegetable Kurma', calories: 650 },
            { name: 'Rice + Pulissery + Olan', calories: 590 },
            { name: 'Chapati + Kadala Curry', calories: 610 },
            { name: 'Rice + Sambar + Beetroot Pachadi', calories: 570 },
            { name: 'Tapioca + Kadala Curry', calories: 540 },
            { name: 'Rice + Kalan + Thoran', calories: 600 },
        ],
        nonVegetarian: [
            { name: 'Rice + Fish Curry + Thoran', calories: 700 },
            { name: 'Parotta (2) + Chicken Curry', calories: 750 },
            { name: 'Rice + Beef Curry + Avial', calories: 780 },
            { name: 'Chapati (4) + Egg Curry + Salad', calories: 680 },
            { name: 'Rice + Chicken Fry + Sambar', calories: 720 },
            { name: 'Parotta (2) + Beef Fry', calories: 790 },
            { name: 'Rice + Prawn Curry + Thoran', calories: 710 },
            { name: 'Rice + Fish Fry + Rasam', calories: 690 },
            { name: 'Chapati + Mutton Curry', calories: 770 },
            { name: 'Rice + Egg Roast + Sambar + Thoran', calories: 660 },
        ]
    },
    snacks: [
        { name: 'Banana + Peanuts (30g)', calories: 200 },
        { name: 'Banana Chips (50g)', calories: 250 },
        { name: 'Pazham Pori (2) + Tea', calories: 280 },
        { name: 'Unniyappam (3) + Tea', calories: 270 },
        { name: 'Sukhiyan (2) + Tea', calories: 240 },
        { name: 'Murukku (50g)', calories: 260 },
        { name: 'Mixture (50g)', calories: 270 },
        { name: 'Ada Pradhaman (small bowl)', calories: 300 },
        { name: 'Achappam (4) + Coffee', calories: 250 },
        { name: 'Banana + Dates (5)', calories: 220 },
        { name: 'Coconut Ladoo (2)', calories: 280 },
        { name: 'Unniappam (4)', calories: 290 },
    ]
};

// Ingredient Mapping (Dish -> Ingredients)
const ingredientMapping = {
    // Breakfast Items
    'Puttu': ['Rice Flour', 'Grated Coconut', 'Cumin Seeds'],
    'Kadala Curry': ['Black Chickpeas', 'Coconut', 'Shallots', 'Spices (Chili, Coriander, Turmeric)', 'Curry Leaves'],
    'Appam': ['Rice Flour', 'Yeast', 'Coconut Milk', 'Sugar'],
    'Vegetable Stew': ['Potato', 'Carrot', 'Green Peas', 'Coconut Milk', 'Spices (Cardamom, Cloves, Cinnamon)', 'Curry Leaves'],
    'Idiyappam': ['Rice Flour', 'Grated Coconut', 'Salt'],
    'Dosa': ['Dosa Batter (Rice, Urad Dal)', 'Oil'],
    'Sambar': ['Toor Dal', 'Mixed Vegetables (Drumstick, Carrot, Ladies Finger)', 'Tamarind', 'Sambar Powder', 'Asafoetida'],
    'Coconut Chutney': ['Grated Coconut', 'Green Chili', 'Ginger', 'Mustard Seeds', 'Curry Leaves'],
    'Idli': ['Idli Batter (Rice, Urad Dal)'],
    'Upma': ['Rava (Semolina)', 'Onion', 'Green Chili', 'Ginger', 'Mustard Seeds'],
    'Banana': ['Banana'],
    'Parippu Curry': ['Moong Dal', 'Coconut', 'Green Chili', 'Cumin Seeds', 'Garlic'],
    'Wheat Dosa': ['Wheat Flour', 'Green Chili', 'Ginger', 'Curry Leaves'],
    'Kerala Egg Curry (veg)': ['Eggs', 'Onion', 'Tomato', 'Coconut Milk', 'Spices'], // "veg" usually implies egg is the protein
    'Pathiri': ['Rice Flour', 'Coconut Milk'],
    'Vegetable Kurma': ['Mixed Vegetables', 'Coconut', 'Cashews', 'Spices', 'Yogurt'],
    'Egg Curry': ['Eggs', 'Onion', 'Tomato', 'Spices', 'Coconut Milk'],
    'Egg Roast': ['Eggs', 'Onion', 'Tomato', 'Spices'],
    'Chicken Stew': ['Chicken', 'Potato', 'Carrot', 'Coconut Milk', 'Spices'],
    'Chicken Curry': ['Chicken', 'Onion', 'Tomato', 'Ginger Garlic Paste', 'Spices', 'Coconut Oil'],
    'Fish Moilee': ['Fish', 'Coconut Milk', 'Tomato', 'Ginger', 'Green Chili', 'Lemon'],
    'Chicken Fry': ['Chicken', 'Spices (Chili, Turmeric, Pepper)', 'Ginger Garlic Paste', 'Curry Leaves', 'Coconut Oil'],
    'Beef Fry': ['Beef', 'Coconut Slices', 'Onion', 'Spices', 'Curry Leaves'],
    'Poori': ['Wheat Flour', 'Oil'],
    'Egg Masala': ['Eggs', 'Onion', 'Tomato', 'Spices'],

    // Lunch/Dinner Items
    'Rice': ['Rice (Matta or White)'],
    'Avial': ['Mixed Vegetables (Yam, Drumstick, Carrot, Beans, Plantain)', 'Coconut', 'Green Chili', 'Yogurt', 'Curry Leaves', 'Coconut Oil'],
    'Thoran': ['Vegetable of Choice (Cabbage, Beans, etc.)', 'Grated Coconut', 'Green Chili', 'Mustard Seeds', 'Curry Leaves'],
    'Papadam': ['Papadam'],
    'Rasam': ['Tamarind', 'Tomato', 'Pepper', 'Cumin', 'Garlic', 'Rasam Powder'],
    'Cabbage Thoran': ['Cabbage', 'Grated Coconut', 'Green Chili', 'Mustard Seeds'],
    'Mezhukkupuratti': ['Vegetable of Choice (Beans, Long Beans)', 'Shallots', 'Garlic', 'Red Chili Flakes', 'Coconut Oil'],
    'Erissery': ['Pumpkin/Yam', 'Cowpeas', 'Coconut', 'Cumin Seeds', 'Mustard Seeds'],
    'Pachadi': ['Beetroot/Pineapple/Cucumber', 'Yogurt', 'Coconut', 'Mustard Seeds'],
    'Ghee Rice': ['Basmati Rice', 'Ghee', 'Spices (Cardamom, Cloves, Cinnamon)', 'Onion', 'Cashews', 'Raisins'],
    'Raita': ['Yogurt', 'Onion', 'Cucumber', 'Green Chili'],
    'Dal Fry': ['Toor Dal', 'Onion', 'Tomato', 'Green Chili', 'Spices'],
    'Biryani Rice': ['Basmati Rice', 'Ghee', 'Spices'],
    'Salad': ['Cucumber', 'Carrot', 'Onion', 'Tomato'],
    'Pulissery': ['Yogurt', 'Coconut', 'Green Chili', 'Cumin Seeds', 'Turmeric', 'Vegetable (Cucumber/Pumpkin)'],
    'Olan': ['Ash Gourd', 'Red Cowpeas', 'Coconut Milk', 'Curry Leaves', 'Coconut Oil'],
    'Beetroot Pachadi': ['Beetroot', 'Yogurt', 'Coconut', 'Mustard Seeds'],
    'Tapioca': ['Tapioca', 'Turmeric', 'Salt'],
    'Kalan': ['Yogurt', 'Raw Banana/Yam', 'Coconut', 'Pepper', 'Fenugreek'],
    'Fish Curry': ['Fish', 'Kudampuli (Gambooge)', 'Chili Powder', 'Turmeric', 'Fenugreek', 'Ginger', 'Garlic'],
    'Karimeen Pollichathu': ['Karimeen (Pearl Spot) Fish', 'Banana Leaves', 'Onion', 'Tomato', 'Ginger', 'Garlic', 'Spices'],
    'Prawn Curry': ['Prawns', 'Coconut (Roasted or Milk)', 'Spices', 'Kudampuli or Mango'],
    'Mutton Curry': ['Mutton', 'Onion', 'Tomato', 'Ginger Garlic Paste', 'Spices'],
    'Chicken Biryani': ['Chicken', 'Basmati Rice', 'Ghee', 'Onion', 'Tomato', 'Yogurt', 'Spices', 'Mint', 'Coriander'],
    'Fish Biryani': ['Fish', 'Basmati Rice', 'Ghee', 'Spices', 'Onion', 'Tomato'],
    'Duck Roast': ['Duck', 'Onion', 'Tomato', 'Ginger Garlic Paste', 'Spices', 'Coconut Milk'],
    'Chapati': ['Wheat Flour', 'Oil/Ghee'],
    'Parotta': ['Maida (All Purpose Flour)', 'Egg', 'Oil'],
    'Dal': ['Toor Dal/Moong Dal', 'Turmeric', 'Salt'],
    'Fish Fry': ['Fish', 'Chili Powder', 'Turmeric', 'Pepper', 'Lemon Juice'],

    // Snacks
    'Banana': ['Banana'],
    'Peanuts': ['Peanuts'],
    'Banana Chips': ['Raw Banana', 'Coconut Oil', 'Turmeric', 'Salt'],
    'Pazham Pori': ['Ripe Plantain', 'Maida', 'Rice Flour', 'Sugar', 'Turmeric', 'Oil'],
    'Tea': ['Tea Powder', 'Milk', 'Sugar', 'Cardamom'],
    'Unniyappam': ['Rice Flour', 'Jaggery', 'Banana', 'Coconut Bits', 'Sesame Seeds', 'Ghee/Oil'],
    'Sukhiyan': ['Moong Dal', 'Jaggery', 'Maida', 'Coconut', 'Cardamom'],
    'Murukku': ['Rice Flour', 'Urad Dal Flour', 'Sesame Seeds/Cumin', 'Oil', 'Chili Powder'],
    'Mixture': ['Besan (Gram Flour)', 'Peanuts', 'Curry Leaves', 'Spices', 'Oil'],
    'Ada Pradhaman': ['Ada (Rice Flakes)', 'Jaggery', 'Coconut Milk', 'Ghee', 'Cashews', 'Raisins', 'Cardamom'],
    'Achappam': ['Rice Flour', 'Coconut Milk', 'Egg', 'Sugar', 'Sesame Seeds', 'Oil'],
    'Coffee': ['Coffee Powder', 'Milk', 'Sugar'],
    'Dates': ['Dates'],
    'Coconut Ladoo': ['Desiccated Coconut', 'Condensed Milk', 'Cardamom'],
    'Unniappam': ['Rice Flour', 'Jaggery', 'Banana', 'Coconut Bits', 'Oil'],
};

// Application State
let currentUserData = null;
let currentPlan = null;

// DOM Elements
const dietForm = document.getElementById('diet-form');
const generateBtn = document.getElementById('generate-btn');
const inputSection = document.getElementById('input-section');
const resultsSection = document.getElementById('results-section');
const regenerateBtn = document.getElementById('regenerate-btn');
const backBtn = document.getElementById('back-btn');
const weekPlan = document.getElementById('week-plan');
const dailyCaloriesEl = document.getElementById('daily-calories');
const proteinTargetEl = document.getElementById('protein-target');
const carbsTargetEl = document.getElementById('carbs-target');
const fatsTargetEl = document.getElementById('fats-target');
const waterIntakeEl = document.getElementById('water-intake');
const goalRateEl = document.getElementById('goal-rate');

// Shopping List Elements
const shoppingListBtn = document.getElementById('shopping-list-btn');
const shoppingModal = document.getElementById('shopping-modal');
const closeModalBtn = document.getElementById('close-modal');
const shoppingListItems = document.getElementById('shopping-list-items');
const printBtn = document.getElementById('print-btn');
const newItemInput = document.getElementById('new-item-input');
const addItemBtn = document.getElementById('add-item-btn');

// Theme Management
function initTheme() {
    const savedTheme = localStorage.getItem('theme') || 'light';
    document.documentElement.setAttribute('data-theme', savedTheme);
}

function toggleTheme() {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'light' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
}

// Initialize theme immediately
initTheme();

// Wait for DOM before adding theme toggle listener
document.addEventListener('DOMContentLoaded', () => {
    const themeToggle = document.getElementById('theme-toggle');
    if (themeToggle) {
        themeToggle.addEventListener('click', toggleTheme);
    }
});

// Event Listeners
// Event Listeners
dietForm.addEventListener('submit', handleFormSubmit);
regenerateBtn.addEventListener('click', regeneratePlan);
backBtn.addEventListener('click', goBackToForm);
shoppingListBtn.addEventListener('click', showShoppingList);
closeModalBtn.addEventListener('click', () => shoppingModal.classList.add('hidden'));
printBtn.addEventListener('click', () => window.print());
addItemBtn.addEventListener('click', addManualItem);
newItemInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') addManualItem();
});

// Close modal when clicking outside
window.addEventListener('click', (e) => {
    if (e.target === shoppingModal) {
        shoppingModal.classList.add('hidden');
    }
});

// Calculate Daily Calorie Needs
function calculateCalories(age, weight, activity, goalSurplus) {
    // Simplified BMR calculation (male-biased for weight gain)
    // Using Mifflin-St Jeor equation simplified
    const bmr = 10 * weight + 6.25 * 170 - 5 * age + 5;

    // Apply activity multiplier
    const tdee = bmr * parseFloat(activity);

    // Add surplus for weight gain
    const targetCalories = Math.round(tdee + parseInt(goalSurplus));

    return targetCalories;
}

// Calculate Water Intake
function calculateWater(weight, activity) {
    // Base: 35ml per kg of body weight
    const baseWater = weight * 0.035;

    // Add extra for activity level
    const activityMultiplier = parseFloat(activity) > 1.5 ? 0.5 : 0;

    return (baseWater + activityMultiplier).toFixed(1);
}

// Calculate Macros (Weight gain focus)
function calculateMacros(dailyCalories, weight) {
    // Protein: ~2.2g per kg of bodyweight
    const protein = Math.round(weight * 2.2);
    // Fats: ~25% of total calories (9 calories per gram)
    const fats = Math.round((dailyCalories * 0.25) / 9);
    // Carbs: Remaining calories (4 calories per gram)
    const carbs = Math.round((dailyCalories - (protein * 4) - (fats * 9)) / 4);
    
    return { protein, carbs, fats };
}

// Get Random Meal with avoidance of consecutive repeats
function getRandomMeal(mealType, preference, avoidMealName = null) {
    let mealOptions = [];

    if (mealType === 'snack') {
        mealOptions = keralaMeals.snacks;
    } else if (preference === 'vegetarian') {
        mealOptions = keralaMeals[mealType].vegetarian;
    } else if (preference === 'non-vegetarian') {
        mealOptions = keralaMeals[mealType].nonVegetarian;
    } else { // both
        mealOptions = [
            ...keralaMeals[mealType].vegetarian,
            ...keralaMeals[mealType].nonVegetarian
        ];
    }

    if (avoidMealName) {
        const filteredOptions = mealOptions.filter(m => m.name !== avoidMealName);
        if (filteredOptions.length > 0) {
            mealOptions = filteredOptions;
        }
    }

    return mealOptions[Math.floor(Math.random() * mealOptions.length)];
}

// Generate Weekly Diet Plan
function generateWeekPlan(dailyCalories, preference) {
    const weekPlanData = [];
    const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

    let prevBreakfast = null;
    let prevLunch = null;
    let prevDinner = null;
    let prevSnack = null;

    days.forEach(day => {
        const breakfast = getRandomMeal('breakfast', preference, prevBreakfast);
        const lunch = getRandomMeal('lunch', preference, prevLunch);
        const dinner = getRandomMeal('dinner', preference, prevDinner);
        const snack = getRandomMeal('snack', preference, prevSnack);
        
        prevBreakfast = breakfast.name;
        prevLunch = lunch.name;
        prevDinner = dinner.name;
        prevSnack = snack.name;

        weekPlanData.push({
            day,
            meals: {
                breakfast,
                lunch,
                dinner,
                snack
            },
            totalCalories: breakfast.calories + lunch.calories + dinner.calories + snack.calories
        });
    });

    return weekPlanData;
}

// Display Week Plan
function displayWeekPlan(planData) {
    weekPlan.innerHTML = '';

    planData.forEach(dayData => {
        const dayCard = document.createElement('div');
        dayCard.className = 'day-card';

        dayCard.innerHTML = `
      <h3>${dayData.day}</h3>
      
      <div class="meal">
        <div class="meal-type">🌅 Breakfast</div>
        <div class="meal-content">${dayData.meals.breakfast.name}</div>
        <div class="meal-calories">~${dayData.meals.breakfast.calories} kcal</div>
      </div>
      
      <div class="meal">
        <div class="meal-type">☀️ Lunch</div>
        <div class="meal-content">${dayData.meals.lunch.name}</div>
        <div class="meal-calories">~${dayData.meals.lunch.calories} kcal</div>
      </div>
      
      <div class="meal">
        <div class="meal-type">🌙 Dinner</div>
        <div class="meal-content">${dayData.meals.dinner.name}</div>
        <div class="meal-calories">~${dayData.meals.dinner.calories} kcal</div>
      </div>
      
      <div class="meal">
        <div class="meal-type">🍵 Snack</div>
        <div class="meal-content">${dayData.meals.snack.name}</div>
        <div class="meal-calories">~${dayData.meals.snack.calories} kcal</div>
      </div>
    `;

        weekPlan.appendChild(dayCard);
    });
}

// Handle Form Submit
function handleFormSubmit(e) {
    e.preventDefault();

    // Add loading state
    generateBtn.classList.add('loading');
    generateBtn.textContent = '';

    // Simulate processing delay
    setTimeout(() => {
        // Get form data
        const age = parseInt(document.getElementById('age').value);
        const weight = parseFloat(document.getElementById('weight').value);
        const activity = document.getElementById('activity').value;
        const preference = document.getElementById('preference').value;
        const goalSurplus = document.getElementById('goal').value;

        // Store user data
        currentUserData = { age, weight, activity, preference, goalSurplus };

        // Calculate calories, macros and water
        const dailyCalories = calculateCalories(age, weight, activity, goalSurplus);
        const macros = calculateMacros(dailyCalories, weight);
        const waterIntake = calculateWater(weight, activity);
        const goalRate = (parseInt(goalSurplus) / 1000).toFixed(2);

        // Update summary
        dailyCaloriesEl.textContent = dailyCalories;
        proteinTargetEl.textContent = macros.protein + 'g';
        carbsTargetEl.textContent = macros.carbs + 'g';
        fatsTargetEl.textContent = macros.fats + 'g';
        waterIntakeEl.textContent = waterIntake;
        goalRateEl.textContent = goalRate;

        // Generate and display plan
        const plan = generateWeekPlan(dailyCalories, preference);
        currentPlan = plan; // Store for shopping list
        displayWeekPlan(plan);

        // Remove loading state
        generateBtn.classList.remove('loading');
        generateBtn.textContent = 'Generate Diet Plan';

        // Show results, hide form
        inputSection.classList.add('hidden');
        resultsSection.classList.remove('hidden');

        // Scroll to results
        resultsSection.scrollIntoView({ behavior: 'smooth' });
    }, 800);
}

// Regenerate Plan
function regeneratePlan() {
    if (!currentUserData) return;

    regenerateBtn.classList.add('loading');
    regenerateBtn.textContent = '';

    setTimeout(() => {
        const dailyCalories = calculateCalories(
            currentUserData.age,
            currentUserData.weight,
            currentUserData.activity,
            currentUserData.goalSurplus
        );
        const macros = calculateMacros(dailyCalories, currentUserData.weight);

        // Update macros on regeneration
        proteinTargetEl.textContent = macros.protein + 'g';
        carbsTargetEl.textContent = macros.carbs + 'g';
        fatsTargetEl.textContent = macros.fats + 'g';

        // Generate new plan with same user data
        const plan = generateWeekPlan(dailyCalories, currentUserData.preference);
        currentPlan = plan; // Store for shopping list
        displayWeekPlan(plan);

        regenerateBtn.classList.remove('loading');
        regenerateBtn.textContent = 'Generate New Plan';

        // Scroll to top of results
        weekPlan.scrollIntoView({ behavior: 'smooth' });
    }, 600);
}

// Go Back to Form
function goBackToForm() {
    inputSection.classList.remove('hidden');
    resultsSection.classList.add('hidden');

    // Scroll to form
    inputSection.scrollIntoView({ behavior: 'smooth' });
}

// Show Shopping List
function showShoppingList() {
    if (!currentPlan) return;

    const allIngredients = new Set();

    // Iterate through each day and meal
    currentPlan.forEach(day => {
        Object.values(day.meals).forEach(meal => {
            // Split meal name into components (e.g., "Rice + Sambar" -> "Rice", "Sambar")
            const components = meal.name.split(' + ');

            components.forEach(component => {
                // Remove quantity info like "(30g)"
                const cleanName = component.replace(/\s*\(\d+g\)$/, '').trim();

                // Get ingredients from mapping
                // Try exact match first, then partial match if needed
                let ingredients = ingredientMapping[cleanName];

                // Fallback: Check if we have a mapping that ends with this name (e.g. matching "Chicken Curry" for "Kerala Chicken Curry")
                if (!ingredients) {
                    const keys = Object.keys(ingredientMapping);
                    const match = keys.find(key => cleanName.includes(key));
                    if (match) ingredients = ingredientMapping[match];
                }

                if (ingredients) {
                    ingredients.forEach(ing => allIngredients.add(ing));
                } else {
                    // If no mapping found, add the component itself as an item
                    allIngredients.add(cleanName);
                }
            });
        });
    });

    // Convert Set to Array and Sort
    const sortedIngredients = Array.from(allIngredients).sort();

    // Generate HTML
    if (sortedIngredients.length === 0) {
        shoppingListItems.innerHTML = '<p>No items found.</p>';
    } else {
        const listHtml = sortedIngredients.map(item => `
            <div class="shopping-item">
                <input type="checkbox" id="item-${item.replace(/\s+/g, '-')}" />
                <label for="item-${item.replace(/\s+/g, '-')}">${item}</label>
            </div>
        `).join('');

        shoppingListItems.innerHTML = `
            <div class="shopping-category">
                <h3>Checklist</h3>
                ${listHtml}
            </div>
        `;
    }

    // Show Modal
    shoppingModal.classList.remove('hidden');
}

// Add Manual Item
function addManualItem() {
    const text = newItemInput.value.trim();
    if (!text) return;

    // Create item HTML
    const newItemHtml = `
        <div class="shopping-item manual-item">
            <input type="checkbox" id="item-${text.replace(/\s+/g, '-')}" checked />
            <label for="item-${text.replace(/\s+/g, '-')}">${text}</label>
        </div>
    `;

    // Check if list is empty/has "no items" text
    const category = shoppingListItems.querySelector('.shopping-category');
    if (category) {
        // Append to existing list
        category.insertAdjacentHTML('beforeend', newItemHtml);
    } else {
        // Create new list structure if empty
        shoppingListItems.innerHTML = `
            <div class="shopping-category">
                <h3>Checklist</h3>
                ${newItemHtml}
            </div>
        `;
    }

    // Clear input
    newItemInput.value = '';
    newItemInput.focus();
}
