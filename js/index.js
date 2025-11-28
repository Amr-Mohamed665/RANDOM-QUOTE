// Quote data
const quotes = [
  {
    text: "The only way to do great work is to love what you do.",
    author: "Steve Jobs",
    category: "motivation",
  },
  {
    text: "Innovation distinguishes between a leader and a follower.",
    author: "Steve Jobs",
    category: "leadership",
  },
  {
    text: "Imagination is more important than knowledge.",
    author: "Albert Einstein",
    category: "wisdom",
  },
  {
    text: "Be the change you wish to see in the world.",
    author: "Mahatma Gandhi",
    category: "inspiration",
  },
  {
    text: "The future belongs to those who believe in the beauty of their dreams.",
    author: "Eleanor Roosevelt",
    category: "inspiration",
  },
  {
    text: "Success is not final, failure is not fatal: it is the courage to continue that counts.",
    author: "Winston Churchill",
    category: "success",
  },
  {
    text: "Love is composed of a single soul inhabiting two bodies.",
    author: "Aristotle",
    category: "love"
  },
  {
    text: "The best and most beautiful things in the world cannot be seen or even touched - they must be felt with the heart.",
    author: "Helen Keller",
    category: "love",
  },
  {
    text: "Try to be a rainbow in someone's cloud.",
    author: "Maya Angelou",
    category: "happiness",
  },
  {
    text: "You can't connect the dots looking forward; you can only connect them looking backwards.",
    author: "Steve Jobs",
    category: "wisdom",
  },
  // Additional Motivation Quotes
  {
    text: "Believe you can and you're halfway there.",
    author: "Theodore Roosevelt",
    category: "motivation",
  },
  {
    text: "The only impossible journey is the one you never begin.",
    author: "Tony Robbins",
    category: "motivation",
  },
  {
    text: "Don't watch the clock; do what it does. Keep going.",
    author: "Sam Levenson",
    category: "motivation",
  },
  {
    text: "Everything you've ever wanted is on the other side of fear.",
    author: "George Addair",
    category: "motivation",
  },
  {
    text: "It does not matter how slowly you go as long as you do not stop.",
    author: "Confucius",
    category: "motivation",
  },
  // Additional Leadership Quotes
  {
    text: "Leadership is not about being in charge. It's about taking care of those in your charge.",
    author: "Simon Sinek",
    category: "leadership",
  },
  {
    text: "A leader is one who knows the way, goes the way, and shows the way.",
    author: "John C. Maxwell",
    category: "leadership",
  },
  {
    text: "The greatest leader is not necessarily the one who does the greatest things. He is the one that gets the people to do the greatest things.",
    author: "Ronald Reagan",
    category: "leadership",
  },
  {
    text: "Before you are a leader, success is all about growing yourself. When you become a leader, success is all about growing others.",
    author: "Jack Welch",
    category: "leadership",
  },
  {
    text: "Leadership and learning are indispensable to each other.",
    author: "John F. Kennedy",
    category: "leadership",
  },
  // Additional Wisdom Quotes
  {
    text: "The only true wisdom is in knowing you know nothing.",
    author: "Socrates",
    category: "wisdom",
  },
  {
    text: "In the middle of difficulty lies opportunity.",
    author: "Albert Einstein",
    category: "wisdom",
  },
  {
    text: "The fool doth think he is wise, but the wise man knows himself to be a fool.",
    author: "William Shakespeare",
    category: "wisdom",
  },
  {
    text: "Knowledge speaks, but wisdom listens.",
    author: "Jimi Hendrix",
    category: "wisdom",
  },
  {
    text: "Turn your wounds into wisdom.",
    author: "Oprah Winfrey",
    category: "wisdom",
  },
  // Additional Inspiration Quotes
  {
    text: "The best time to plant a tree was 20 years ago. The second best time is now.",
    author: "Chinese Proverb",
    category: "inspiration",
  },
  {
    text: "What lies behind us and what lies before us are tiny matters compared to what lies within us.",
    author: "Ralph Waldo Emerson",
    category: "inspiration",
  },
  {
    text: "Start where you are. Use what you have. Do what you can.",
    author: "Arthur Ashe",
    category: "inspiration",
  },
  {
    text: "Act as if what you do makes a difference. It does.",
    author: "William James",
    category: "inspiration",
  },
  {
    text: "You are never too old to set another goal or to dream a new dream.",
    author: "C.S. Lewis",
    category: "inspiration",
  },
  {
    text: "It is during our darkest moments that we must focus to see the light.",
    author: "Aristotle",
    category: "inspiration",
  },
  {
    text: "Believe in yourself. You are braver than you think, more talented than you know, and capable of more than you imagine.",
    author: "Roy T. Bennett",
    category: "inspiration",
  },
  // Additional Success Quotes
  {
    text: "Success is not the key to happiness. Happiness is the key to success.",
    author: "Albert Schweitzer",
    category: "success",
  },
  {
    text: "The way to get started is to quit talking and begin doing.",
    author: "Walt Disney",
    category: "success",
  },
  {
    text: "Don't be afraid to give up the good to go for the great.",
    author: "John D. Rockefeller",
    category: "success",
  },
  {
    text: "I find that the harder I work, the more luck I seem to have.",
    author: "Thomas Jefferson",
    category: "success",
  },
  {
    text: "Success usually comes to those who are too busy to be looking for it.",
    author: "Henry David Thoreau",
    category: "success",
  },
  {
    text: "Opportunities don't happen. You create them.",
    author: "Chris Grosser",
    category: "success",
  },
  // Additional Love Quotes
  {
    text: "Love all, trust a few, do wrong to none.",
    author: "William Shakespeare",
    category: "love",
  },
  {
    text: "Where there is love there is life.",
    author: "Mahatma Gandhi",
    category: "love",
  },
  {
    text: "The greatest happiness of life is the conviction that we are loved.",
    author: "Victor Hugo",
    category: "love",
  },
  {
    text: "To love and be loved is to feel the sun from both sides.",
    author: "David Viscott",
    category: "love",
  },
  {
    text: "Love recognizes no barriers. It jumps hurdles, leaps fences, penetrates walls to arrive at its destination full of hope.",
    author: "Maya Angelou",
    category: "love",
  },
  {
    text: "Being deeply loved by someone gives you strength, while loving someone deeply gives you courage.",
    author: "Lao Tzu",
    category: "love",
  },
  // Additional Happiness Quotes
  {
    text: "Happiness is not something ready made. It comes from your own actions.",
    author: "Dalai Lama",
    category: "happiness",
  },
  {
    text: "The most important thing is to enjoy your life—to be happy—it's all that matters.",
    author: "Audrey Hepburn",
    category: "happiness",
  },
  {
    text: "Happiness is when what you think, what you say, and what you do are in harmony.",
    author: "Mahatma Gandhi",
    category: "happiness",
  },
  {
    text: "For every minute you are angry you lose sixty seconds of happiness.",
    author: "Ralph Waldo Emerson",
    category: "happiness",
  },
  {
    text: "Happiness is not by chance, but by choice.",
    author: "Jim Rohn",
    category: "happiness",
  },
  {
    text: "The purpose of our lives is to be happy.",
    author: "Dalai Lama",
    category: "happiness",
  },
  {
    text: "Happiness is a direction, not a place.",
    author: "Sydney J. Harris",
    category: "happiness",
  },
  // Additional Life Quotes
  {
    text: "Life is what happens when you're busy making other plans.",
    author: "John Lennon",
    category: "life",
  },
  {
    text: "The purpose of life is not to be happy. It is to be useful, to be honorable, to be compassionate.",
    author: "Ralph Waldo Emerson",
    category: "life",
  },
  {
    text: "Life is really simple, but we insist on making it complicated.",
    author: "Confucius",
    category: "life",
  },
  {
    text: "In the end, it's not the years in your life that count. It's the life in your years.",
    author: "Abraham Lincoln",
    category: "life",
  },
  {
    text: "Life is either a daring adventure or nothing at all.",
    author: "Helen Keller",
    category: "life",
  },
  {
    text: "The biggest adventure you can take is to live the life of your dreams.",
    author: "Oprah Winfrey",
    category: "life",
  },
  {
    text: "If you don't like something, change it. If you can't change it, change your attitude.",
    author: "Maya Angelou",
    category: "life",
  },
];

let currentQuote = quotes[0];
let selectedCategory = "all";

// DOM elements
const quoteText = document.getElementById("quote-text");
const quoteAuthor = document.getElementById("quote-author");
const newQuoteBtn = document.getElementById("new-quote-btn");
const shareTwitterBtn = document.getElementById("share-twitter-btn");
const copyClipboardBtn = document.getElementById("copy-clipboard-btn");
const favoriteBtn = document.getElementById("favorite-btn");
const categoryTags = document.querySelectorAll(".category-tag");
const currentCategoryDisplay = document.getElementById("current-category");
const quoteCategoryBadge = document.getElementById("quote-category-badge");
const quoteCategoryText = document.getElementById("quote-category-text");

// Favorites menu elements
const favoritesMenuBtn = document.getElementById("favorites-menu-btn");
const favoritesDropdown = document.getElementById("favorites-dropdown");
const favoritesList = document.getElementById("favorites-list");
const favoritesEmpty = document.getElementById("favorites-empty");
const favoritesCount = document.getElementById("favorites-count");
const favoritesTotal = document.getElementById("favorites-total");
const clearFavoritesBtn = document.getElementById("clear-favorites-btn");

// New Quote functionality
function getRandomQuote(category = "all") {
  let filteredQuotes = quotes;

  if (category !== "all") {
    filteredQuotes = quotes.filter((quote) => quote.category === category);
  }

  if (filteredQuotes.length === 0) {
    filteredQuotes = quotes;
  }

  const randomIndex = Math.floor(Math.random() * filteredQuotes.length);
  return filteredQuotes[randomIndex];
}

// Favorite functionality
let favorites = JSON.parse(localStorage.getItem("favoriteQuotes") || "[]");

// Check if current quote is favorited
function updateFavoriteButton() {
  const quoteId = `${currentQuote.author}-${currentQuote.text.substring(
    0,
    20
  )}`;
  const isFavorited = favorites.some((fav) => fav.id === quoteId);

  if (isFavorited) {
    favoriteBtn.innerHTML = '<i class="fa-solid fa-heart mr-2"></i>Saved';
    favoriteBtn.classList.add("bg-pink-200", "text-pink-700");
    favoriteBtn.classList.remove("bg-pink-100", "text-pink-600");
  } else {
    favoriteBtn.innerHTML = '<i class="fa-regular fa-heart mr-2"></i>Save';
    favoriteBtn.classList.remove("bg-pink-200", "text-pink-700");
    favoriteBtn.classList.add("bg-pink-100", "text-pink-600");
  }
}

function displayQuote(quote) {
  quoteText.textContent = `"${quote.text}"`;
  quoteAuthor.textContent = quote.author;
  currentQuote = quote;

  // Update category badge
  const categoryName = quote.category.charAt(0).toUpperCase() + quote.category.slice(1);
  quoteCategoryText.textContent = categoryName;

  // Update category badge color based on category
  const categoryColors = {
    inspiration: "from-yellow-500 to-orange-500",
    motivation: "from-indigo-500 to-purple-500",
    success: "from-green-500 to-teal-500",
    wisdom: "from-blue-500 to-indigo-500",
    love: "from-pink-500 to-rose-500",
    happiness: "from-yellow-400 to-amber-500",
    leadership: "from-orange-500 to-red-500",
    life: "from-cyan-500 to-blue-500",
  };

  // Remove all gradient classes
  quoteCategoryBadge.className = "inline-flex items-center px-4 py-2 text-white rounded-full text-sm font-semibold shadow-lg bg-gradient-to-r";
  
  // Add specific gradient for the category
  const gradient = categoryColors[quote.category] || "from-indigo-500 to-purple-500";
  quoteCategoryBadge.classList.add(...gradient.split(" "));

  // Add animation
  quoteText.style.opacity = "0";
  quoteAuthor.style.opacity = "0";
  quoteCategoryBadge.style.opacity = "0";

  setTimeout(() => {
    quoteText.style.opacity = "1";
    quoteAuthor.style.opacity = "1";
    quoteCategoryBadge.style.opacity = "1";
  }, 150);

  // Update favorite button state for the new quote
  updateFavoriteButton();
}

// Event listeners
newQuoteBtn.addEventListener("click", () => {
  const newQuote = getRandomQuote(selectedCategory);
  displayQuote(newQuote);

  // Button animation
  newQuoteBtn.style.transform = "scale(0.95)";
  setTimeout(() => {
    newQuoteBtn.style.transform = "scale(1)";
  }, 150);
});

// Share to Twitter
shareTwitterBtn.addEventListener("click", () => {
  const tweetText = `"${currentQuote.text}" - ${currentQuote.author}`;
  const tweetUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(
    tweetText
  )}`;
  window.open(tweetUrl, "_blank");
});

// Copy to clipboard
copyClipboardBtn.addEventListener("click", async () => {
  const textToCopy = `"${currentQuote.text}" - ${currentQuote.author}`;

  try {
    await navigator.clipboard.writeText(textToCopy);

    // Visual feedback
    const originalText = copyClipboardBtn.innerHTML;
    copyClipboardBtn.innerHTML =
      '<i class="fa-solid fa-check mr-2"></i>Copied!';
    copyClipboardBtn.classList.add("bg-green-100", "text-green-700");
    copyClipboardBtn.classList.remove("bg-gray-100", "text-gray-700");

    setTimeout(() => {
      copyClipboardBtn.innerHTML = originalText;
      copyClipboardBtn.classList.remove("bg-green-100", "text-green-700");
      copyClipboardBtn.classList.add("bg-gray-100", "text-gray-700");
    }, 2000);
  } catch (err) {
    console.error("Failed to copy text: ", err);
  }
});

// Favorite button click handler
favoriteBtn.addEventListener("click", () => {
  const quoteId = `${currentQuote.author}-${currentQuote.text.substring(
    0,
    20
  )}`;
  const isFavorited = favorites.some((fav) => fav.id === quoteId);

  if (isFavorited) {
    favorites = favorites.filter((fav) => fav.id !== quoteId);
    favoriteBtn.innerHTML = '<i class="fa-regular fa-heart mr-2"></i>Save';
    favoriteBtn.classList.remove("bg-pink-200", "text-pink-700");
    favoriteBtn.classList.add("bg-pink-100", "text-pink-600");
  } else {
    favorites.push({
      id: quoteId,
      text: currentQuote.text,
      author: currentQuote.author,
      category: currentQuote.category,
    });
    favoriteBtn.innerHTML = '<i class="fa-solid fa-heart mr-2"></i>Saved';
    favoriteBtn.classList.add("bg-pink-200", "text-pink-700");
    favoriteBtn.classList.remove("bg-pink-100", "text-pink-600");
  }

  localStorage.setItem("favoriteQuotes", JSON.stringify(favorites));
  updateFavoritesCount();
});

// Category tag functionality
categoryTags.forEach((tag) => {
  tag.addEventListener("click", () => {
    const category = tag.getAttribute("data-category");
    selectedCategory = category;

    // Update active state
    categoryTags.forEach((t) => {
      t.classList.remove("bg-indigo-600", "text-white", "shadow-md");
      t.classList.add("bg-white", "text-gray-700", "border", "border-gray-200");
    });

    tag.classList.remove("bg-white", "text-gray-700", "border", "border-gray-200");
    tag.classList.add("bg-indigo-600", "text-white", "shadow-md");

    // Update category display
    const categoryName = category === "all" ? "All Categories" : category.charAt(0).toUpperCase() + category.slice(1);
    currentCategoryDisplay.textContent = categoryName;

    // Get and display a new quote from the selected category
    const newQuote = getRandomQuote(category);
    displayQuote(newQuote);
  });
});

// Initialize
displayQuote(currentQuote);

// Favorites Menu Functionality
function updateFavoritesCount() {
  const count = favorites.length;
  favoritesTotal.textContent = count;
  
  if (count > 0) {
    favoritesCount.textContent = count;
    favoritesCount.classList.remove("hidden");
  } else {
    favoritesCount.classList.add("hidden");
  }
}

function renderFavoritesList() {
  if (favorites.length === 0) {
    favoritesEmpty.classList.remove("hidden");
    favoritesList.innerHTML = '';
    favoritesList.appendChild(favoritesEmpty);
  } else {
    favoritesEmpty.classList.add("hidden");
    
    const favoritesHTML = favorites.map((fav, index) => `
      <div class="p-4 border-b border-gray-100 hover:bg-gray-50 transition-colors">
        <div class="flex items-start justify-between">
          <div class="flex-1 cursor-pointer quote-item" data-index="${index}">
            <p class="text-gray-800 font-medium mb-2 text-sm leading-relaxed">"${fav.text}"</p>
            <div class="flex items-center justify-between">
              <cite class="text-xs text-indigo-600 not-italic font-semibold">— ${fav.author}</cite>
              <span class="text-xs px-2 py-1 bg-${getCategoryColor(fav.category)}-100 text-${getCategoryColor(fav.category)}-700 rounded-full">
                ${fav.category.charAt(0).toUpperCase() + fav.category.slice(1)}
              </span>
            </div>
          </div>
          <button class="ml-3 text-pink-500 hover:text-pink-700 remove-favorite" data-id="${fav.id}">
            <i class="fa-solid fa-trash text-sm"></i>
          </button>
        </div>
      </div>
    `).join('');
    
    favoritesList.innerHTML = favoritesHTML;
    
    // Add click listeners to quote items
    document.querySelectorAll('.quote-item').forEach(item => {
      item.addEventListener('click', (e) => {
        const index = parseInt(e.currentTarget.getAttribute('data-index'));
        const quote = favorites[index];
        displayQuote(quote);
        favoritesDropdown.classList.add('hidden');
      });
    });
    
    // Add click listeners to remove buttons
    document.querySelectorAll('.remove-favorite').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const id = e.currentTarget.getAttribute('data-id');
        favorites = favorites.filter(fav => fav.id !== id);
        localStorage.setItem("favoriteQuotes", JSON.stringify(favorites));
        renderFavoritesList();
        updateFavoritesCount();
        updateFavoriteButton();
      });
    });
  }
}

function getCategoryColor(category) {
  const colors = {
    inspiration: 'yellow',
    motivation: 'indigo',
    success: 'green',
    wisdom: 'blue',
    love: 'pink',
    happiness: 'amber',
    leadership: 'orange',
    life: 'cyan'
  };
  return colors[category] || 'indigo';
}

// Toggle favorites menu
favoritesMenuBtn.addEventListener('click', (e) => {
  e.stopPropagation();
  favoritesDropdown.classList.toggle('hidden');
  renderFavoritesList();
  updateFavoritesCount();
});

// Close menu when clicking outside
document.addEventListener('click', (e) => {
  if (!favoritesDropdown.contains(e.target) && !favoritesMenuBtn.contains(e.target)) {
    favoritesDropdown.classList.add('hidden');
  }
});

// Clear all favorites
clearFavoritesBtn.addEventListener('click', () => {
  Swal.fire({
    title: 'Clear All Favorites?',
    text: "You won't be able to revert this!",
    icon: 'warning',
    showCancelButton: true,
    confirmButtonColor: '#ec4899',
    cancelButtonColor: '#6b7280',
    confirmButtonText: 'Yes, clear all!',
    cancelButtonText: 'Cancel'
  }).then((result) => {
    if (result.isConfirmed) {
      favorites = [];
      localStorage.setItem("favoriteQuotes", JSON.stringify(favorites));
      renderFavoritesList();
      updateFavoritesCount();
      updateFavoriteButton();
      
      Swal.fire({
        title: 'Cleared!',
        text: 'All favorite quotes have been removed.',
        icon: 'success',
        confirmButtonColor: '#ec4899',
        timer: 2000,
        showConfirmButton: false
      });
    }
  });
});

// Initialize favorites count
updateFavoritesCount();
