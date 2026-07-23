import React, { useState } from 'react';
import { useSelector } from 'react-redux';
import Modal from '../components/Modal';
import { 
  IoRestaurantOutline, 
  IoTimeOutline, 
  IoSparklesOutline, 
  IoFlameOutline, 
  IoCheckmarkCircleOutline,
  IoAlertCircleOutline
} from 'react-icons/io5';

const RecipeRecommendations = () => {
  const { items: inventory } = useSelector((state) => state.inventory);

  const [selectedRecipe, setSelectedRecipe] = useState(null);
  const [generatingAi, setGeneratingAi] = useState(false);
  const [aiRecipe, setAiRecipe] = useState(null);

  // Extract items nearing expiration
  const expiringIngredients = inventory.filter(item => item.status === 'expired-near');

  const defaultRecipes = [
    {
      id: 'r1',
      title: 'Fluffy Spinach Frittata',
      time: '20 mins',
      difficulty: 'Easy',
      calories: '280 kcal',
      matchingIngredients: ['Organic Spinach', 'Whole Milk 1L'],
      allIngredients: ['Organic Spinach (150g)', 'Whole Milk 1L (60ml)', 'Eggs (4)', 'Cheddar Cheese (50g)', 'Butter (1 tbsp)', 'Salt & Pepper'],
      steps: [
        'Whisk the eggs, whole milk, salt, and pepper in a medium bowl until thoroughly combined.',
        'Melt butter in an oven-safe skillet over medium-high heat. Add the organic spinach and sauté for 2 mins until wilted.',
        'Pour the whisked egg mixture into the skillet over the spinach. Sprinkle shredded cheese evenly over the top.',
        'Cook for 4-5 mins on the stove until the edges set, then transfer to a preheated oven at 400°F (200°C) for 8 mins until golden and cooked through.'
      ],
      image: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=300&q=80'
    },
    {
      id: 'r2',
      title: 'Creamy Spinach Pasta Alfredo',
      time: '25 mins',
      difficulty: 'Medium',
      calories: '490 kcal',
      matchingIngredients: ['Organic Spinach', 'Whole Milk 1L'],
      allIngredients: ['Penne Pasta (200g)', 'Organic Spinach (100g)', 'Whole Milk 1L (120ml)', 'Garlic cloves (2)', 'Parmesan Cheese (60g)', 'Olive Oil', 'Nutmeg pinch'],
      steps: [
        'Boil pasta in salted water according to package directions, draining 1 minute before al dente.',
        'Sauté minced garlic in olive oil in a pan until fragrant. Add spinach and let wilt.',
        'Pour in the milk and bring to a simmer. Turn heat to low, add grated parmesan, and stir continuously until thick and velvety.',
        'Add a pinch of ground nutmeg, toss in the pasta, and cook for 1 minute in the sauce. Serve hot with cracked black pepper.'
      ],
      image: 'https://images.unsplash.com/photo-1645112411341-6c4fd023714a?auto=format&fit=crop&w=300&q=80'
    },
    {
      id: 'r3',
      title: 'French Toast Bake',
      time: '30 mins',
      difficulty: 'Easy',
      calories: '320 kcal',
      matchingIngredients: ['Whole Milk 1L', 'Sourdough Bread'],
      allIngredients: ['Sourdough Bread (4 slices)', 'Whole Milk 1L (150ml)', 'Eggs (2)', 'Cinnamon (1 tsp)', 'Maple Syrup (2 tbsp)', 'Vanilla Extract'],
      steps: [
        'Grease a small baking dish. Cut the sourdough bread slices into cubes and layer them in the dish.',
        'In a bowl, beat eggs, milk, cinnamon, vanilla extract, and maple syrup.',
        'Pour the mixture evenly over the bread cubes, pressing them down to ensure they absorb the egg wash. Let sit for 5 minutes.',
        'Bake at 375°F (190°C) for 20-25 mins until the top is puffed, golden brown, and crispy.'
      ],
      image: 'https://images.unsplash.com/photo-1484723091739-30a097e8f929?auto=format&fit=crop&w=300&q=80'
    }
  ];

  const triggerAiGenerator = () => {
    if (expiringIngredients.length === 0) {
      alert("No expiring ingredients found in inventory to match. Add item warnings first!");
      return;
    }
    
    setGeneratingAi(true);
    setAiRecipe(null);

    setTimeout(() => {
      // Simulate generating a creative recipe combining whatever is expiring
      const ingredientsListNames = expiringIngredients.map(i => i.name);
      
      const newAiRecipe = {
        id: 'r-ai',
        title: `AI Custom Chef: Pan-Seared ${ingredientsListNames[0] || 'Surplus'} Stir Fry`,
        time: '15 mins',
        difficulty: 'Easy',
        calories: '240 kcal',
        isAiGenerated: true,
        matchingIngredients: ingredientsListNames,
        allIngredients: [...ingredientsListNames.map(name => `${name} (Available quantity)`), 'Garlic (2 cloves)', 'Soy sauce (1 tbsp)', 'Sesame Oil', 'Spices'],
        steps: [
          `Prep all matching expiring ingredients: ${ingredientsListNames.join(', ')}. Slice into bite-sized strips.`,
          'Heat sesame oil in a wok or large skillet over high heat. Toss in minced garlic and sauté for 30 seconds.',
          'Add the ingredients according to density (denser first, leafy greens at the absolute end). Sauté vigorously for 4 mins.',
          'Drizzle soy sauce, sprinkle spices, toss to incorporate, and remove from heat. Serve immediately with sesame seeds.'
        ]
      };
      
      setAiRecipe(newAiRecipe);
      setGeneratingAi(false);
      alert('AI Recipe generation complete!');
    }, 1800);
  };

  return (
    <div className="space-y-8 text-left">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div className="space-y-1">
          <h2 className="text-2xl md:text-3xl font-extrabold text-zinc-950 dark:text-white flex items-center gap-2">
            AI Sous-Chef Recipes
          </h2>
          <p className="text-sm text-zinc-500 dark:text-zinc-400">
            Automatically matches expiring pantry items with delicious, easy-to-cook recipes. Save money and prevent waste.
          </p>
        </div>

        <button
          onClick={triggerAiGenerator}
          disabled={generatingAi}
          className="bg-gradient-to-r from-emerald-500 to-teal-500 hover:brightness-110 text-white font-extrabold px-5 py-3 rounded-xl shadow-lg shadow-emerald-500/10 text-xs flex items-center gap-1.5 transition-all"
        >
          {generatingAi ? (
            <>
              <span className="w-3.5 h-3.5 rounded-full border-2 border-t-white border-emerald-300 animate-spin"></span>
              <span>AI Mixing...</span>
            </>
          ) : (
            <>
              <IoSparklesOutline className="text-sm" />
              <span>Generate AI Meal Idea</span>
            </>
          )}
        </button>
      </div>

      {/* Expiring Ingredients Summary board */}
      <div className="glassmorphism rounded-3xl border border-zinc-200/50 dark:border-zinc-800/40 p-5 shadow-sm space-y-3">
        <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest block">Expiring Pantry Ingredients</span>
        
        {expiringIngredients.length === 0 ? (
          <div className="p-2 text-xs text-zinc-400 font-semibold flex items-center gap-1.5">
            <IoCheckmarkCircleOutline className="text-emerald-500 text-base" /> All pantry items are stable and fresh. No urgent rescue required!
          </div>
        ) : (
          <div className="flex flex-wrap gap-2">
            {expiringIngredients.map((item) => (
              <span key={item.id} className="inline-flex items-center gap-1.5 rounded-full bg-amber-500/10 border border-amber-500/20 px-3 py-1 text-xs font-bold text-amber-600 dark:text-amber-400">
                <IoAlertCircleOutline /> {item.name} ({getRemainingDaysText(item.expiryDate)})
              </span>
            ))}
          </div>
        )}
      </div>

      {/* AI Recipe output section */}
      {aiRecipe && (
        <div className="p-6 rounded-3xl bg-gradient-to-br from-emerald-500/10 via-teal-500/5 to-transparent border border-emerald-500/20 space-y-4">
          <div className="flex justify-between items-center">
            <span className="text-[10px] font-bold text-emerald-500 uppercase tracking-wider flex items-center gap-1">
              <IoSparklesOutline /> AI Generated Chef Plate
            </span>
            <button 
              onClick={() => setAiRecipe(null)}
              className="text-xs text-zinc-400 hover:text-zinc-600"
            >
              Clear AI Card
            </button>
          </div>
          
          <div className="flex flex-col md:flex-row gap-6 justify-between items-start">
            <div className="space-y-2 text-left">
              <h3 className="text-lg font-extrabold text-zinc-950 dark:text-white">{aiRecipe.title}</h3>
              <p className="text-xs text-zinc-500 leading-relaxed">
                Uses expiring elements: <strong>{aiRecipe.matchingIngredients.join(', ')}</strong>.
              </p>
              <div className="flex gap-4 text-xs font-semibold pt-1">
                <span className="flex items-center gap-1 text-zinc-400"><IoTimeOutline /> {aiRecipe.time}</span>
                <span className="flex items-center gap-1 text-zinc-400"><IoFlameOutline /> {aiRecipe.difficulty}</span>
              </div>
            </div>
            
            <button
              onClick={() => setSelectedRecipe(aiRecipe)}
              className="bg-emerald-500 hover:bg-emerald-600 text-white text-xs font-bold px-4 py-2.5 rounded-xl shadow-md"
            >
              View Cooking Steps
            </button>
          </div>
        </div>
      )}

      {/* Recipe list grid */}
      <h3 className="text-sm font-bold text-zinc-500 dark:text-zinc-400 uppercase tracking-widest">Recommended Chef Recipes</h3>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {defaultRecipes.map((recipe) => (
          <div 
            key={recipe.id}
            className="glassmorphism-card rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 flex flex-col justify-between"
          >
            {/* Image */}
            <div className="h-44 bg-zinc-200 relative overflow-hidden">
              <img 
                src={recipe.image} 
                alt={recipe.title} 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
              {/* Match tag */}
              <div className="absolute top-3 left-3 bg-zinc-900/80 backdrop-blur-xs text-white text-[9px] font-extrabold px-2 py-0.5 rounded-full uppercase tracking-wider border border-white/10">
                Uses {recipe.matchingIngredients.length} expiring items
              </div>
            </div>

            {/* Content Details */}
            <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
              <div className="space-y-2">
                <h4 className="font-extrabold text-sm text-zinc-950 dark:text-white leading-normal truncate-2-lines">
                  {recipe.title}
                </h4>
                <p className="text-[11px] text-zinc-400 font-semibold leading-normal">
                  Matching: {recipe.matchingIngredients.join(', ')}
                </p>
              </div>

              {/* Footer info */}
              <div className="flex items-center justify-between border-t border-zinc-200/10 dark:border-zinc-800/30 pt-3">
                <div className="flex space-x-3 text-[10px] text-zinc-400 font-semibold">
                  <span className="flex items-center gap-1"><IoTimeOutline /> {recipe.time}</span>
                  <span className="flex items-center gap-1"><IoFlameOutline /> {recipe.difficulty}</span>
                </div>
                <button
                  onClick={() => setSelectedRecipe(recipe)}
                  className="text-xs font-bold text-emerald-500 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors"
                >
                  View Steps &rarr;
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Cooking Step details modal */}
      <Modal
        isOpen={!!selectedRecipe}
        onClose={() => setSelectedRecipe(null)}
        title={selectedRecipe?.title}
      >
        {selectedRecipe && (
          <div className="space-y-6 text-left">
            {/* Stats */}
            <div className="flex gap-4 text-xs font-semibold bg-zinc-100 dark:bg-zinc-900 p-3.5 rounded-xl border border-zinc-200/10">
              <span className="text-zinc-500">Cook Time: <strong className="text-zinc-800 dark:text-white">{selectedRecipe.time}</strong></span>
              <span className="text-zinc-500">Difficulty: <strong className="text-zinc-800 dark:text-white">{selectedRecipe.difficulty}</strong></span>
              <span className="text-zinc-500">Calories: <strong className="text-zinc-800 dark:text-white">{selectedRecipe.calories || 'N/A'}</strong></span>
            </div>

            {/* Ingredients */}
            <div className="space-y-2">
              <h4 className="text-xs font-bold text-zinc-400 uppercase tracking-wider">Required Ingredients</h4>
              <ul className="grid grid-cols-2 gap-2 text-xs font-medium text-zinc-700 dark:text-zinc-300">
                {selectedRecipe.allIngredients.map((ing, idx) => (
                  <li key={idx} className="flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                    <span>{ing}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Directions Stepper */}
            <div className="space-y-4">
              <h4 className="text-xs font-bold text-zinc-400 uppercase tracking-wider">Cooking Instructions</h4>
              <ol className="space-y-4 text-xs text-zinc-600 dark:text-zinc-300 leading-relaxed font-medium">
                {selectedRecipe.steps.map((step, idx) => (
                  <li key={idx} className="flex gap-3">
                    <span className="flex-shrink-0 w-5 h-5 rounded-full bg-emerald-500/10 text-emerald-500 font-bold flex items-center justify-center text-[10px]">
                      {idx + 1}
                    </span>
                    <span className="flex-1 mt-0.5">{step}</span>
                  </li>
                ))}
              </ol>
            </div>

            <button
              onClick={() => {
                alert('Pantry ingredients automatically marked as consumed (Green points accrued)!');
                setSelectedRecipe(null);
              }}
              className="w-full bg-emerald-500 hover:bg-emerald-600 text-white font-extrabold py-3.5 rounded-xl shadow-lg shadow-emerald-500/25 transition-all text-xs"
            >
              Mark Ingredients as Consumed (Rescue Completed)
            </button>
          </div>
        )}
      </Modal>
    </div>
  );
};

const getRemainingDaysText = (expiryDate) => {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const exp = new Date(expiryDate);
  exp.setHours(0, 0, 0, 0);
  const diffTime = exp.getTime() - today.getTime();
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  if (diffDays < 0) return 'expired';
  if (diffDays === 0) return 'today';
  if (diffDays === 1) return 'tomorrow';
  return `${diffDays} days left`;
};

export default RecipeRecommendations;
