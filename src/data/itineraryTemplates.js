// Template Itineraries for PlanYourDates
// Mix of generic (customizable) and city-specific templates

export const TEMPLATE_THEMES = {
  ROMANTIC: 'romantic',
  ADVENTURE: 'adventure',
  FOODIE: 'foodie',
  CULTURE: 'culture'
};

export const THEME_CONFIG = {
  romantic: {
    label: 'Romantic',
    icon: 'Heart',
    color: 'rose',
    description: 'Perfect for date nights and special occasions'
  },
  adventure: {
    label: 'Adventure',
    icon: 'Compass',
    color: 'blue',
    description: 'Outdoor activities and exciting experiences'
  },
  foodie: {
    label: 'Foodie',
    icon: 'UtensilsCrossed',
    color: 'orange',
    description: 'Culinary tours and dining experiences'
  },
  culture: {
    label: 'Culture',
    icon: 'Palette',
    color: 'purple',
    description: 'Museums, galleries, and cultural events'
  }
};

const itineraryTemplates = [
  // ======================
  // ROMANTIC TEMPLATES
  // ======================
  {
    id: 'romantic-nyc-sunset-dinner',
    theme: TEMPLATE_THEMES.ROMANTIC,
    city: 'New York',
    isGeneric: false,

    title: "NYC Sunset & Rooftop Dinner",
    description: "A romantic evening with sunset views and fine dining overlooking the city",
    relativeDate: 14,
    estimatedBudget: 180,
    duration: "4-5 hours",
    tags: ['Evening', 'Upscale', 'City Views'],

    template: {
      creatorName: '',
      keyLocations: [
        { name: "The Edge Observation Deck", address: "30 Hudson Yards", shortNote: "Sunset views" },
        { name: "230 Fifth Rooftop Bar", address: "230 5th Ave", shortNote: "Dinner with a view" }
      ],
      activities: [
        {
          startTime: '17:30',
          endTime: '18:30',
          title: 'Sunset at The Edge',
          type: 'activity',
          location: {
            name: 'The Edge Observation Deck',
            address: '30 Hudson Yards',
            crossStreet: '',
            neighborhood: 'Hudson Yards',
            mapsUrl: 'https://maps.google.com/?q=30+Hudson+Yards+New+York',
            stops: null
          },
          notes: 'Book tickets in advance online. Arrive 30 mins before sunset for best views.',
          tips: 'Glass floor section is perfect for photos. Sunset times vary by season.',
          budget: { estimated: 40, actual: null, note: '$38 per person' }
        },
        {
          startTime: '19:00',
          endTime: '21:00',
          title: 'Dinner at 230 Fifth Rooftop',
          type: 'dining',
          location: {
            name: '230 Fifth Rooftop Bar',
            address: '230 5th Ave',
            crossStreet: 'at 27th St',
            neighborhood: 'NoMad',
            mapsUrl: 'https://maps.google.com/?q=230+5th+Ave+New+York',
            stops: null
          },
          notes: 'Make reservation for 7 PM. Request outdoor seating for best views.',
          tips: 'Heated and enclosed in winter. Amazing Empire State Building views.',
          budget: { estimated: 140, actual: null, note: '$120-160 per couple' }
        }
      ],
      budget: { estimated: { total: 180, breakdown: 'Edge tickets + rooftop dinner' }, actual: { total: null, breakdown: null } }
    }
  },

  {
    id: 'romantic-cozy-movie-night',
    theme: TEMPLATE_THEMES.ROMANTIC,
    city: null,
    isGeneric: true,

    title: "Cozy Movie & Dessert Night",
    description: "A relaxed evening with a movie and sweet treats at your favorite spots",
    relativeDate: 7,
    estimatedBudget: 55,
    duration: "3-4 hours",
    tags: ['Evening', 'Casual', 'Budget-Friendly'],

    template: {
      creatorName: '',
      keyLocations: [
        { name: "[Your favorite cinema]", address: "", shortNote: "Pick a theater near you" },
        { name: "[Dessert spot]", address: "", shortNote: "Ice cream or cafe nearby" }
      ],
      activities: [
        {
          startTime: '19:00',
          endTime: '21:30',
          title: 'Movie Night',
          type: 'activity',
          location: {
            name: '[Your Local Cinema]',
            address: '[Fill in your preferred theater]',
            crossStreet: '',
            neighborhood: '',
            mapsUrl: '',
            stops: null
          },
          notes: 'Pick a romantic comedy, drama, or something you both want to see',
          tips: 'Book tickets online to skip the line. Arrive early for good seats.',
          budget: { estimated: 30, actual: null, note: '~$15 per ticket' }
        },
        {
          startTime: '21:45',
          endTime: '22:30',
          title: 'Dessert & Coffee',
          type: 'cafe',
          location: {
            name: '[Nearby Cafe or Ice Cream Shop]',
            address: '[Fill in your favorite dessert spot]',
            crossStreet: '',
            neighborhood: '',
            mapsUrl: '',
            stops: null
          },
          notes: 'Walk and chat about the movie. Share a dessert!',
          tips: 'Late-night ice cream shops or 24hr diners work great',
          budget: { estimated: 25, actual: null, note: '~$20-30 for two' }
        }
      ],
      budget: { estimated: { total: 55, breakdown: 'Movie tickets + dessert' }, actual: { total: null, breakdown: null } }
    }
  },

  {
    id: 'romantic-beach-sunset-walk',
    theme: TEMPLATE_THEMES.ROMANTIC,
    city: null,
    isGeneric: true,

    title: "Beach Sunset & Picnic",
    description: "Romantic beach walk at sunset with a cozy picnic dinner",
    relativeDate: 10,
    estimatedBudget: 40,
    duration: "3-4 hours",
    tags: ['Evening', 'Outdoor', 'Relaxed'],

    template: {
      creatorName: '',
      keyLocations: [
        { name: "[Your local beach]", address: "", shortNote: "Find a spot near you" }
      ],
      activities: [
        {
          startTime: '17:30',
          endTime: '18:30',
          title: 'Arrive & Set Up Picnic',
          type: 'arrival',
          location: {
            name: '[Your Local Beach]',
            address: '[Beach name and location]',
            crossStreet: '',
            neighborhood: '',
            mapsUrl: '',
            stops: null
          },
          notes: 'Bring a blanket, pillows, and pack a picnic dinner (sandwiches, fruits, drinks)',
          tips: 'Check sunset time for your location. Arrive 1 hour before.',
          budget: { estimated: 35, actual: null, note: 'Picnic food ~$30-40' }
        },
        {
          startTime: '18:30',
          endTime: '19:30',
          title: 'Sunset Walk Along the Shore',
          type: 'activity',
          location: {
            name: 'Beach Shoreline',
            address: '',
            crossStreet: '',
            neighborhood: '',
            mapsUrl: '',
            stops: null
          },
          notes: 'Take off shoes and walk along the water. Perfect for photos!',
          tips: 'Bring a camera or use portrait mode on your phone',
          budget: { estimated: null, actual: null, note: '' }
        },
        {
          startTime: '19:30',
          endTime: '20:30',
          title: 'Picnic Dinner on the Beach',
          type: 'dining',
          location: {
            name: 'Beach Picnic Spot',
            address: '',
            crossStreet: '',
            neighborhood: '',
            mapsUrl: '',
            stops: null
          },
          notes: 'Watch the sunset colors fade while enjoying your meal',
          tips: 'Bring a small speaker for background music (keep volume low)',
          budget: { estimated: null, actual: null, note: 'Already included above' }
        }
      ],
      budget: { estimated: { total: 35, breakdown: 'Picnic supplies' }, actual: { total: null, breakdown: null } }
    }
  },

  {
    id: 'romantic-wine-paint-night',
    theme: TEMPLATE_THEMES.ROMANTIC,
    city: null,
    isGeneric: true,

    title: "Wine & Paint Night",
    description: "Creative date at a paint-and-sip studio followed by late-night bites",
    relativeDate: 14,
    estimatedBudget: 110,
    duration: "4-5 hours",
    tags: ['Evening', 'Creative', 'Social'],

    template: {
      creatorName: '',
      keyLocations: [
        { name: "[Paint & sip studio]", address: "", shortNote: "Look for one near you" },
        { name: "[Late night restaurant]", address: "", shortNote: "Casual dining spot" }
      ],
      activities: [
        {
          startTime: '19:00',
          endTime: '21:30',
          title: 'Paint & Sip Class',
          type: 'activity',
          location: {
            name: '[Local Paint Studio - e.g., Painting with a Twist, Pinot\'s Palette]',
            address: '[Studio address]',
            crossStreet: '',
            neighborhood: '',
            mapsUrl: '',
            stops: null
          },
          notes: 'Book a couples session in advance. All materials provided, no experience needed.',
          tips: 'BYOB or wine provided depending on studio. Choose a fun painting theme!',
          budget: { estimated: 80, actual: null, note: '~$35-45 per person' }
        },
        {
          startTime: '21:45',
          endTime: '22:45',
          title: 'Late Night Bites',
          type: 'dining',
          location: {
            name: '[Nearby Restaurant or Bar]',
            address: '[Fill in]',
            crossStreet: '',
            neighborhood: '',
            mapsUrl: '',
            stops: null
          },
          notes: 'Grab appetizers or late-night snacks. Compare your paintings!',
          tips: 'Many paint studios are near restaurant districts',
          budget: { estimated: 30, actual: null, note: '~$25-35' }
        }
      ],
      budget: { estimated: { total: 110, breakdown: 'Paint class + dinner' }, actual: { total: null, breakdown: null } }
    }
  },

  // ======================
  // ADVENTURE TEMPLATES
  // ======================
  {
    id: 'adventure-central-park-nyc',
    theme: TEMPLATE_THEMES.ADVENTURE,
    city: 'New York',
    isGeneric: false,

    title: "Central Park Adventure Day",
    description: "Bike through Central Park with a picnic lunch and rowboat ride",
    relativeDate: 10,
    estimatedBudget: 85,
    duration: "5-6 hours",
    tags: ['Daytime', 'Outdoor', 'Active'],

    template: {
      creatorName: '',
      keyLocations: [
        { name: "Central Park Bike Rental", address: "Columbus Circle entrance", shortNote: "Start here" },
        { name: "Bethesda Fountain", address: "Mid-Park at 72nd St", shortNote: "Picnic spot" },
        { name: "Loeb Boathouse", address: "East Park at 74th St", shortNote: "Rowboat rental" }
      ],
      activities: [
        {
          startTime: '10:00',
          endTime: '12:00',
          title: 'Bike Tour of Central Park',
          type: 'activity',
          location: {
            name: 'Central Park Bike Rental (Columbus Circle)',
            address: 'Columbus Circle',
            crossStreet: '',
            neighborhood: 'Central Park',
            mapsUrl: 'https://maps.google.com/?q=Central+Park+Bike+Rental+Columbus+Circle',
            stops: null
          },
          notes: 'Ride through Bow Bridge, Bethesda Terrace, Strawberry Fields, The Mall',
          tips: 'Rent bikes for 2-3 hours. Helmets included.',
          budget: { estimated: 40, actual: null, note: '~$15-20 per bike' }
        },
        {
          startTime: '12:30',
          endTime: '13:30',
          title: 'Picnic at Bethesda Fountain',
          type: 'dining',
          location: {
            name: 'Bethesda Fountain',
            address: 'Mid-Park at 72nd St',
            crossStreet: '',
            neighborhood: 'Central Park',
            mapsUrl: 'https://maps.google.com/?q=Bethesda+Fountain+Central+Park',
            stops: null
          },
          notes: 'Pack sandwiches from a nearby cafe or bring your own',
          tips: 'Whole Foods at Columbus Circle (59th St) is great for picnic supplies',
          budget: { estimated: 25, actual: null, note: 'Pack your own or buy nearby' }
        },
        {
          startTime: '14:00',
          endTime: '15:00',
          title: 'Rowboat on The Lake',
          type: 'activity',
          location: {
            name: 'Loeb Boathouse',
            address: 'East Park at 74th St',
            crossStreet: '',
            neighborhood: 'Central Park',
            mapsUrl: 'https://maps.google.com/?q=Loeb+Boathouse+Central+Park',
            stops: null
          },
          notes: 'Rent a rowboat for 1 hour. First-come, first-served.',
          tips: 'Very romantic! Takes some coordination to row together 😊',
          budget: { estimated: 20, actual: null, note: '$20 per hour + deposit' }
        }
      ],
      budget: { estimated: { total: 85, breakdown: 'Bikes + picnic + rowboat' }, actual: { total: null, breakdown: null } }
    }
  },

  {
    id: 'adventure-hiking-waterfall',
    theme: TEMPLATE_THEMES.ADVENTURE,
    city: null,
    isGeneric: true,

    title: "Hiking & Waterfall Picnic",
    description: "Morning hike to a scenic waterfall with a packed lunch",
    relativeDate: 7,
    estimatedBudget: 30,
    duration: "4-5 hours",
    tags: ['Morning', 'Nature', 'Active'],

    template: {
      creatorName: '',
      keyLocations: [
        { name: "[Local hiking trail]", address: "", shortNote: "Find a trail near you" }
      ],
      activities: [
        {
          startTime: '08:00',
          endTime: '08:30',
          title: 'Arrive at Trailhead',
          type: 'arrival',
          location: {
            name: '[Your Local Hiking Trail]',
            address: '[Trail name and parking location]',
            crossStreet: '',
            neighborhood: '',
            mapsUrl: '',
            stops: null
          },
          notes: 'Pack water, snacks, sunscreen, bug spray. Wear comfortable hiking shoes.',
          tips: 'Check AllTrails app for trail conditions and reviews',
          budget: { estimated: null, actual: null, note: '' }
        },
        {
          startTime: '08:30',
          endTime: '11:00',
          title: 'Hike to Waterfall',
          type: 'activity',
          location: {
            name: 'Trail to Waterfall',
            address: '',
            crossStreet: '',
            neighborhood: '',
            mapsUrl: '',
            stops: null
          },
          notes: 'Take breaks as needed. Enjoy the scenery and wildlife!',
          tips: 'Download offline maps in case of no cell service',
          budget: { estimated: null, actual: null, note: '' }
        },
        {
          startTime: '11:00',
          endTime: '12:30',
          title: 'Picnic Lunch at Waterfall',
          type: 'dining',
          location: {
            name: 'Waterfall Viewpoint',
            address: '',
            crossStreet: '',
            neighborhood: '',
            mapsUrl: '',
            stops: null
          },
          notes: 'Enjoy packed sandwiches, fruit, and trail mix by the waterfall',
          tips: 'Bring a small blanket or sit on rocks. Pack out all trash!',
          budget: { estimated: 30, actual: null, note: 'Packed lunch ~$25-35' }
        },
        {
          startTime: '12:30',
          endTime: '14:00',
          title: 'Hike Back to Trailhead',
          type: 'activity',
          location: {
            name: 'Return Trail',
            address: '',
            crossStreet: '',
            neighborhood: '',
            mapsUrl: '',
            stops: null
          },
          notes: 'Take your time heading back. Stop for photos along the way.',
          tips: 'Easier going downhill usually, but watch your footing',
          budget: { estimated: null, actual: null, note: '' }
        }
      ],
      budget: { estimated: { total: 30, breakdown: 'Packed lunch' }, actual: { total: null, breakdown: null } }
    }
  },

  {
    id: 'adventure-rock-climbing',
    theme: TEMPLATE_THEMES.ADVENTURE,
    city: null,
    isGeneric: true,

    title: "Indoor Rock Climbing & Lunch",
    description: "Try indoor rock climbing together followed by a well-earned meal",
    relativeDate: 10,
    estimatedBudget: 100,
    duration: "3-4 hours",
    tags: ['Daytime', 'Active', 'Beginner-Friendly'],

    template: {
      creatorName: '',
      keyLocations: [
        { name: "[Climbing gym]", address: "", shortNote: "Find one near you" },
        { name: "[Casual restaurant]", address: "", shortNote: "Nearby lunch spot" }
      ],
      activities: [
        {
          startTime: '10:00',
          endTime: '12:00',
          title: 'Indoor Rock Climbing Session',
          type: 'activity',
          location: {
            name: '[Local Climbing Gym - e.g., Brooklyn Boulders, Planet Granite]',
            address: '[Gym address]',
            crossStreet: '',
            neighborhood: '',
            mapsUrl: '',
            stops: null
          },
          notes: 'Most gyms offer intro lessons and equipment rental. No experience needed!',
          tips: 'Wear comfortable athletic clothes. Climbing shoes provided.',
          budget: { estimated: 60, actual: null, note: '~$25-35pp day pass + rental' }
        },
        {
          startTime: '12:30',
          endTime: '14:00',
          title: 'Post-Climb Lunch',
          type: 'dining',
          location: {
            name: '[Nearby Restaurant]',
            address: '[Restaurant near climbing gym]',
            crossStreet: '',
            neighborhood: '',
            mapsUrl: '',
            stops: null
          },
          notes: 'Grab burgers, burritos, or comfort food. You earned it!',
          tips: 'Many climbing gyms have cafes, or find a casual spot nearby',
          budget: { estimated: 40, actual: null, note: '~$35-45 for two' }
        }
      ],
      budget: { estimated: { total: 100, breakdown: 'Climbing passes + lunch' }, actual: { total: null, breakdown: null } }
    }
  },

  // ======================
  // FOODIE TEMPLATES
  // ======================
  {
    id: 'foodie-nyc-chinatown-tour',
    theme: TEMPLATE_THEMES.FOODIE,
    city: 'New York',
    isGeneric: false,

    title: "Chinatown & Little Italy Food Tour",
    description: "Self-guided food crawl through NYC's most iconic neighborhoods",
    relativeDate: 7,
    estimatedBudget: 75,
    duration: "3-4 hours",
    tags: ['Daytime', 'Walking', 'Budget-Friendly'],

    template: {
      creatorName: '',
      keyLocations: [
        { name: "Joe's Shanghai", address: "9 Pell St", shortNote: "Soup dumplings" },
        { name: "Nom Wah Tea Parlor", address: "13 Doyers St", shortNote: "Dim sum" },
        { name: "Ferrara Bakery", address: "195 Grand St", shortNote: "Italian pastries" }
      ],
      activities: [
        {
          startTime: '12:00',
          endTime: '13:00',
          title: 'Soup Dumplings at Joe\'s Shanghai',
          type: 'dining',
          location: {
            name: 'Joe\'s Shanghai',
            address: '9 Pell St',
            crossStreet: '',
            neighborhood: 'Chinatown',
            mapsUrl: 'https://maps.google.com/?q=9+Pell+St+New+York',
            stops: null
          },
          notes: 'Famous for XLB (xiao long bao). Order the crab & pork soup dumplings!',
          tips: 'Cash only. Be prepared to share a table during busy times.',
          budget: { estimated: 30, actual: null, note: '~$25-35 for two' }
        },
        {
          startTime: '13:30',
          endTime: '14:30',
          title: 'Dim Sum at Nom Wah Tea Parlor',
          type: 'dining',
          location: {
            name: 'Nom Wah Tea Parlor',
            address: '13 Doyers St',
            crossStreet: '',
            neighborhood: 'Chinatown',
            mapsUrl: 'https://maps.google.com/?q=13+Doyers+St+New+York',
            stops: null
          },
          notes: 'NYC\'s oldest dim sum parlor (since 1920). Try scallion pancakes and shrimp dumplings.',
          tips: 'Small portions = order multiple items to share!',
          budget: { estimated: 25, actual: null, note: '~$20-30' }
        },
        {
          startTime: '15:00',
          endTime: '15:45',
          title: 'Pastries at Ferrara Bakery',
          type: 'cafe',
          location: {
            name: 'Ferrara Bakery & Cafe',
            address: '195 Grand St',
            crossStreet: '',
            neighborhood: 'Little Italy',
            mapsUrl: 'https://maps.google.com/?q=195+Grand+St+New+York',
            stops: null
          },
          notes: 'Historic Italian bakery since 1892. Get cannoli, tiramisu, and espresso.',
          tips: 'Walk down Mulberry St for the full Little Italy vibe',
          budget: { estimated: 20, actual: null, note: '~$15-20' }
        }
      ],
      budget: { estimated: { total: 75, breakdown: 'Multi-stop food tour' }, actual: { total: null, breakdown: null } }
    }
  },

  {
    id: 'foodie-brunch-farmers-market',
    theme: TEMPLATE_THEMES.FOODIE,
    city: null,
    isGeneric: true,

    title: "Brunch & Farmer's Market",
    description: "Leisurely brunch followed by a stroll through your local farmer's market",
    relativeDate: 7,
    estimatedBudget: 65,
    duration: "3-4 hours",
    tags: ['Morning', 'Casual', 'Local'],

    template: {
      creatorName: '',
      keyLocations: [
        { name: "[Brunch spot]", address: "", shortNote: "Find a local favorite" },
        { name: "[Farmer's market]", address: "", shortNote: "Check schedule online" }
      ],
      activities: [
        {
          startTime: '10:00',
          endTime: '11:30',
          title: 'Brunch at Local Cafe',
          type: 'dining',
          location: {
            name: '[Your Favorite Brunch Spot]',
            address: '[Restaurant address]',
            crossStreet: '',
            neighborhood: '',
            mapsUrl: '',
            stops: null
          },
          notes: 'Order something you wouldn\'t make at home! Mimosas optional 🍊',
          tips: 'Make a reservation or arrive early (brunch rushes are real)',
          budget: { estimated: 50, actual: null, note: '~$40-60 for two' }
        },
        {
          startTime: '12:00',
          endTime: '13:30',
          title: 'Farmer\'s Market Stroll',
          type: 'activity',
          location: {
            name: '[Local Farmer\'s Market]',
            address: '[Market location - usually weekends]',
            crossStreet: '',
            neighborhood: '',
            mapsUrl: '',
            stops: null
          },
          notes: 'Browse fresh produce, artisan goods, flowers. Buy ingredients for a future date!',
          tips: 'Bring reusable bags. Sample free tastings at vendor stands.',
          budget: { estimated: 15, actual: null, note: 'Optional purchases ~$10-20' }
        }
      ],
      budget: { estimated: { total: 65, breakdown: 'Brunch + market snacks' }, actual: { total: null, breakdown: null } }
    }
  },

  {
    id: 'foodie-food-truck-crawl',
    theme: TEMPLATE_THEMES.FOODIE,
    city: null,
    isGeneric: true,

    title: "Food Truck Crawl",
    description: "Sample different cuisines from multiple food trucks in one evening",
    relativeDate: 10,
    estimatedBudget: 50,
    duration: "2-3 hours",
    tags: ['Evening', 'Casual', 'Budget-Friendly'],

    template: {
      creatorName: '',
      keyLocations: [
        { name: "[Food truck area]", address: "", shortNote: "Downtown or festival area" }
      ],
      activities: [
        {
          startTime: '18:00',
          endTime: '18:45',
          title: 'Stop 1: Tacos or BBQ',
          type: 'dining',
          location: {
            name: '[Food Truck Location]',
            address: '[Common food truck area in your city]',
            crossStreet: '',
            neighborhood: '',
            mapsUrl: '',
            stops: null
          },
          notes: 'Start with something savory. Split one or two items to save room!',
          tips: 'Look for trucks with lines - usually means good food',
          budget: { estimated: 15, actual: null, note: '~$12-18' }
        },
        {
          startTime: '19:00',
          endTime: '19:45',
          title: 'Stop 2: Different Cuisine',
          type: 'dining',
          location: {
            name: '[Different Food Truck]',
            address: '[Same general area]',
            crossStreet: '',
            neighborhood: '',
            mapsUrl: '',
            stops: null
          },
          notes: 'Try something completely different! Asian fusion, Mediterranean, etc.',
          tips: 'Food truck rallies or festivals have multiple trucks in one spot',
          budget: { estimated: 15, actual: null, note: '~$12-18' }
        },
        {
          startTime: '20:00',
          endTime: '20:30',
          title: 'Stop 3: Dessert Truck',
          type: 'cafe',
          location: {
            name: '[Dessert Food Truck]',
            address: '[Same area]',
            crossStreet: '',
            neighborhood: '',
            mapsUrl: '',
            stops: null
          },
          notes: 'Ice cream, cookies, waffles - end on a sweet note!',
          tips: 'Share a dessert and get two drinks instead',
          budget: { estimated: 12, actual: null, note: '~$10-15' }
        }
      ],
      budget: { estimated: { total: 42, breakdown: 'Three food truck stops' }, actual: { total: null, breakdown: null } }
    }
  },

  // ======================
  // CULTURE TEMPLATES
  // ======================
  {
    id: 'culture-nyc-museum-day',
    theme: TEMPLATE_THEMES.CULTURE,
    city: 'New York',
    isGeneric: false,

    title: "NYC Museum Marathon",
    description: "Explore world-class art at The Met and MoMA in one day",
    relativeDate: 14,
    estimatedBudget: 95,
    duration: "6-7 hours",
    tags: ['Daytime', 'Art', 'Walking'],

    template: {
      creatorName: '',
      keyLocations: [
        { name: "The Metropolitan Museum of Art", address: "1000 5th Ave", shortNote: "Morning visit" },
        { name: "Museum of Modern Art (MoMA)", address: "11 W 53rd St", shortNote: "Afternoon visit" }
      ],
      activities: [
        {
          startTime: '10:00',
          endTime: '13:00',
          title: 'Morning at The Met',
          type: 'activity',
          location: {
            name: 'The Metropolitan Museum of Art',
            address: '1000 5th Ave',
            crossStreet: 'at 82nd St',
            neighborhood: 'Upper East Side',
            mapsUrl: 'https://maps.google.com/?q=1000+5th+Ave+New+York',
            stops: null
          },
          notes: 'Suggested admission. Focus on Egyptian wing, European paintings, or rooftop garden.',
          tips: 'Arrive right at opening to beat crowds. Grab a map at entrance.',
          budget: { estimated: 30, actual: null, note: '$30 suggested (pay what you wish)' }
        },
        {
          startTime: '13:30',
          endTime: '14:30',
          title: 'Lunch Break',
          type: 'dining',
          location: {
            name: '[Restaurant near MoMA]',
            address: '53rd St area, Midtown',
            crossStreet: '',
            neighborhood: 'Midtown',
            mapsUrl: '',
            stops: null
          },
          notes: 'Plenty of options in Midtown. Quick lunch to save energy for MoMA.',
          tips: 'The Modern (inside MoMA) is upscale. Nearby delis work great too.',
          budget: { estimated: 30, actual: null, note: '~$25-35 per person' }
        },
        {
          startTime: '15:00',
          endTime: '18:00',
          title: 'Afternoon at MoMA',
          type: 'activity',
          location: {
            name: 'Museum of Modern Art (MoMA)',
            address: '11 W 53rd St',
            crossStreet: '',
            neighborhood: 'Midtown',
            mapsUrl: 'https://maps.google.com/?q=11+W+53rd+St+New+York',
            stops: null
          },
          notes: 'See Starry Night, Warhol, Picasso. Don\'t miss the sculpture garden!',
          tips: 'Free Friday evenings 4-8pm (summer). Otherwise $25 admission.',
          budget: { estimated: 50, actual: null, note: '$25 per person' }
        }
      ],
      budget: { estimated: { total: 110, breakdown: 'Museums + lunch' }, actual: { total: null, breakdown: null } }
    }
  },

  {
    id: 'culture-art-gallery-tour',
    theme: TEMPLATE_THEMES.CULTURE,
    city: null,
    isGeneric: true,

    title: "Local Art Gallery Walk",
    description: "Explore galleries and street art in your city's arts district",
    relativeDate: 10,
    estimatedBudget: 45,
    duration: "3-4 hours",
    tags: ['Afternoon', 'Art', 'Free/Cheap'],

    template: {
      creatorName: '',
      keyLocations: [
        { name: "[Arts district]", address: "", shortNote: "Find your city's gallery area" }
      ],
      activities: [
        {
          startTime: '14:00',
          endTime: '16:00',
          title: 'Gallery Hopping',
          type: 'activity',
          location: {
            name: '[Your City\'s Arts District]',
            address: '[e.g., Chelsea NYC, Wynwood Miami, Arts District LA]',
            crossStreet: '',
            neighborhood: '',
            mapsUrl: '',
            stops: null
          },
          notes: 'Most galleries are free! Visit 3-5 galleries. Chat with artists if possible.',
          tips: 'First Friday/Saturday events often have wine + cheese receptions',
          budget: { estimated: null, actual: null, note: 'Usually free entry' }
        },
        {
          startTime: '16:30',
          endTime: '17:30',
          title: 'Street Art Walk',
          type: 'activity',
          location: {
            name: 'Murals & Street Art',
            address: '[Same neighborhood usually]',
            crossStreet: '',
            neighborhood: '',
            mapsUrl: '',
            stops: null
          },
          notes: 'Search Instagram for local mural spots. Great for photos!',
          tips: 'Use hashtags like #YourCityStreetArt to find cool spots',
          budget: { estimated: null, actual: null, note: '' }
        },
        {
          startTime: '17:45',
          endTime: '18:45',
          title: 'Coffee & Discussion',
          type: 'cafe',
          location: {
            name: '[Local Artsy Cafe]',
            address: '[Cafe in arts district]',
            crossStreet: '',
            neighborhood: '',
            mapsUrl: '',
            stops: null
          },
          notes: 'Talk about your favorite pieces. Many arts districts have unique cafes.',
          tips: 'Some cafes double as galleries!',
          budget: { estimated: 15, actual: null, note: '~$12-18 for drinks' }
        }
      ],
      budget: { estimated: { total: 15, breakdown: 'Just coffee (galleries free!)' }, actual: { total: null, breakdown: null } }
    }
  },

  {
    id: 'culture-live-theater-night',
    theme: TEMPLATE_THEMES.CULTURE,
    city: null,
    isGeneric: true,

    title: "Theater & Dinner Night",
    description: "Classic dinner and a show at your local theater",
    relativeDate: 21,
    estimatedBudget: 150,
    duration: "4-5 hours",
    tags: ['Evening', 'Upscale', 'Special Occasion'],

    template: {
      creatorName: '',
      keyLocations: [
        { name: "[Theater]", address: "", shortNote: "Check local listings" },
        { name: "[Nice restaurant]", address: "", shortNote: "Near theater" }
      ],
      activities: [
        {
          startTime: '18:00',
          endTime: '19:15',
          title: 'Pre-Theater Dinner',
          type: 'dining',
          location: {
            name: '[Restaurant near Theater]',
            address: '[Fill in based on show venue]',
            crossStreet: '',
            neighborhood: '',
            mapsUrl: '',
            stops: null
          },
          notes: 'Make reservation for early seating. Dress nicely for the theater!',
          tips: 'Ask restaurant about pre-theater menus (faster service)',
          budget: { estimated: 80, actual: null, note: '~$70-90 for two' }
        },
        {
          startTime: '20:00',
          endTime: '22:30',
          title: 'Live Theater Show',
          type: 'activity',
          location: {
            name: '[Local Theater or Performing Arts Center]',
            address: '[Venue address]',
            crossStreet: '',
            neighborhood: '',
            mapsUrl: '',
            stops: null
          },
          notes: 'Book tickets in advance! Plays, musicals, comedy shows all work great.',
          tips: 'Check for student/rush tickets if on a budget. Broadway shows NYC = TodayTix app.',
          budget: { estimated: 100, actual: null, note: '~$40-100pp depending on show' }
        }
      ],
      budget: { estimated: { total: 180, breakdown: 'Dinner + show tickets' }, actual: { total: null, breakdown: null } }
    }
  }
];

export default itineraryTemplates;
