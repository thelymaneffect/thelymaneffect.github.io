// Every Lyman Learning game. To add a game, copy an entry and fill it in.
//   subject:  its main subject (must match a name in SUBJECTS)
//   alsoTeaches: the other subjects it teaches (also from SUBJECTS). The game shows up under every one of these buttons too
//   keywords: words families might search for
window.SUBJECTS = ['Art', 'Business', 'Geography', 'Geology', 'History', 'Language Arts', 'Life Skills', 'Math', 'Music', 'Science', 'Social Studies'];
window.GAMES = [
  {
    name: 'Globe Conquest',
    subtitle: 'Geography Game',
    subject: 'Geography',
    alsoTeaches: ['Social Studies', 'Math', 'Science', 'Language Arts'],
    url: 'https://thelymaneffect.github.io/globe-conquest/',
    image: 'images/globe-conquest.jpg',
    description: 'Explore all 199 countries or all 50 U.S. states. Answer questions about capitals, landmarks, nature, and flags to grow your chances on a fraction wheel, then spin to add places to your map. Or just explore: compare different types of maps, see the hemispheres and U.S. regions right on the map, and zoom in to find famous places and all 63 U.S. national parks with photos.',
    facts: ['<b>Adjustable:</b> pick question topics and No-loss or Real-stakes mode', '<b>Explore:</b> types of maps, hemispheres, U.S. regions, famous places, and national parks', '<b>Offline:</b> install it and play in airplane mode'],
    keywords: ['geography', 'national parks', 'hemispheres', 'equator', 'prime meridian', 'regions', 'nature', 'map', 'maps', 'world', 'globe', 'countries', 'states', 'USA', 'United States', 'capitals', 'continents',
      'hemispheres', 'compass', 'directions', 'north south east west', 'flags', 'landmarks', 'famous places', 'oceans', 'rivers', 'mountains',
      'deserts', 'rainforest', 'climate', 'animals', 'nature', 'state birds', 'state flowers', 'culture', 'traditions', 'food', 'languages',
      'greetings', 'hello', 'travel', 'atlas', 'fractions', 'percentages', 'social studies',
      'explore', 'types of maps', 'map projections', 'Mercator', 'Greenland', 'photos']
  },
  {
    name: 'Treasure Hunt',
    subtitle: 'History and Math Game',
    subject: 'History',
    alsoTeaches: ['Math', 'Geography', 'Geology', 'Science', 'Social Studies', 'Language Arts', 'Business', 'Life Skills'],
    url: 'https://thelymaneffect.github.io/treasure-hunt/',
    image: 'images/treasure-hunt.jpg',
    description: 'Pick a place on the world map, use math to pay for the trip, then solve I Spy riddles in stuffed treasure chests and hidden-picture scenes, dig, pan for gold, and follow clues to find the treasure. Hunt for historical treasure from pirate ships to King Tut’s tomb, or for crystals in the places they really grow. After every hunt, real photos and the real story show what truly happened.',
    facts: ['<b>Pick your math:</b> greater than and less than, adding and subtracting, multiplying, or running a business', '<b>Hints that teach:</b> carrying, regrouping, and double-digit multiplication, one step at a time', '<b>For every reader:</b> speakers read the riddles and history lessons, and hard names show how to say them', '<b>Offline:</b> install it and play in airplane mode'],
    keywords: ['history', 'treasure', 'treasure hunt', 'I Spy', 'hidden objects', 'scavenger hunt', 'pirates', 'shipwrecks', 'gold rush', 'lost treasure', 'archaeology', 'Egypt', 'King Tut', 'Vikings', 'Inca', 'Aztec', 'ancient history',
      'crystals', 'rocks', 'minerals', 'gems', 'geology', 'geodes', 'math', 'addition', 'subtraction', 'multiplication', 'greater than less than', 'comparing numbers', 'regrouping', 'carrying', 'borrowing',
      'money', 'budget', 'business', 'entrepreneur', 'profit', 'profit margin', 'payroll', 'geography', 'map', 'compass', 'directions', 'read aloud', 'photos',
      'world history', 'earth science', 'gemstones', 'reading', 'riddles', 'rhymes', 'vocabulary', 'pronunciation', 'economics', 'financial literacy', 'saving', 'problem solving', 'visual scanning', 'hidden pictures', 'explorers', 'archaeologist']
  }
];
