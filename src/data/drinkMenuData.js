export const drinkMenuData = {
  sections: [
    {
      id: "beer",
      title: "BEER ON TAP",
      icon: "Beer",
      items: [
        {
          category: "DOMESTIC",
          drinks: [
            { name: "Bud Light", price: "$6", description: "", isPopular: false, image: "/images/drinks/beer/budlight.jpg", imagePlaceholder: "🍺" },
            { name: "Coors Light", price: "$6", description: "", isPopular: false, image: "/images/drinks/beer/coors.jpg", imagePlaceholder: "🍺" },
            { name: "Michelob Ultra", price: "$6", description: "", isPopular: false, image: "/images/drinks/beer/michelob.jpg", imagePlaceholder: "🍺" }
          ]
        },
        {
          category: "PREMIUM IMPORTS",
          drinks: [
            { name: "Modelo Especial", price: "$7", description: "", isPopular: true, image: "/images/drinks/beer/modelo.jpg", imagePlaceholder: "⭐" },
            { name: "Corona Extra", price: "$7", description: "", isPopular: false, image: "/images/drinks/beer/corona.jpg", imagePlaceholder: "🍺" },
            { name: "Stella Artois", price: "$7", description: "", isPopular: false, image: "/images/drinks/beer/stella.jpg", imagePlaceholder: "🍺" },
            { name: "Heineken", price: "$7", description: "", isPopular: false, image: "/images/drinks/beer/heineken.jpg", imagePlaceholder: "🍺" }
          ]
        },
        {
          category: "CRAFT/IPA",
          drinks: [
            { name: "Lagunitas IPA", price: "$8", description: "", isPopular: false, image: "/images/drinks/beer/lagunitas.jpg", imagePlaceholder: "🍺" },
            { name: "Hazy IPA (Rotating)", price: "$8", description: "", isPopular: false, image: "/images/drinks/beer/hazyipa.jpg", imagePlaceholder: "🍺" },
            { name: "Mango Cart Wheat Ale", price: "$7", description: "", isPopular: false, image: "/images/drinks/beer/mangocart.jpg", imagePlaceholder: "🥭" }
          ]
        },
        {
          category: "BOTTLED BEER",
          drinks: [
            { name: "Kingfisher Premium (India)", price: "$6", description: "", isPopular: false, image: "/images/drinks/beer/kingfisher.jpg", imagePlaceholder: "🍺" },
            { name: "Taj Mahal Lager (India)", price: "$6", description: "", isPopular: false, image: "/images/drinks/beer/tajmahal.jpg", imagePlaceholder: "🍺" },
            { name: "Corona", price: "$6", description: "", isPopular: false, image: "/images/drinks/beer/corona.jpg", imagePlaceholder: "🍺" },
            { name: "Heineken", price: "$6", description: "", isPopular: false, image: "/images/drinks/beer/heineken.jpg", imagePlaceholder: "🍺" },
            { name: "Guinness Stout", price: "$7", description: "", isPopular: false, image: "/images/drinks/beer/guinness.jpg", imagePlaceholder: "🍺" }
          ]
        }
      ]
    },
    {
      id: "wine",
      title: "WINE SELECTION",
      icon: "Wine",
      items: [
        {
          category: "WHITE",
          drinks: [
            { name: "Chardonnay", price: "$9/$34", description: "Glass / Bottle", isPopular: false, image: "/images/drinks/wine/chardonnay.jpg", imagePlaceholder: "🍷" },
            { name: "Sauvignon Blanc", price: "$9/$34", description: "Glass / Bottle", isPopular: false, image: "/images/drinks/wine/sauvignon.jpg", imagePlaceholder: "🍷" },
            { name: "Pinot Grigio", price: "$8/$30", description: "Glass / Bottle", isPopular: false, image: "/images/drinks/wine/pinotgrigio.jpg", imagePlaceholder: "🍷" }
          ]
        },
        {
          category: "RED",
          drinks: [
            { name: "Cabernet Sauvignon", price: "$9/$34", description: "Glass / Bottle", isPopular: false, image: "/images/drinks/wine/cabernet.jpg", imagePlaceholder: "🍷" },
            { name: "Merlot", price: "$8/$30", description: "Glass / Bottle", isPopular: false, image: "/images/drinks/wine/merlot.jpg", imagePlaceholder: "🍷" },
            { name: "Pinot Noir", price: "$9/$34", description: "Glass / Bottle", isPopular: false, image: "/images/drinks/wine/pinotnoir.jpg", imagePlaceholder: "🍷" }
          ]
        },
        {
          category: "SPARKLING",
          drinks: [
            { name: "Prosecco", price: "$9/$34", description: "Glass / Bottle", isPopular: false, image: "/images/drinks/wine/prosecco.jpg", imagePlaceholder: "🥂" }
          ]
        }
      ]
    },
    {
      id: "signature",
      title: "BARCELONA SIGNATURE COCKTAILS",
      subtitle: "BOLD. UNIQUE. UNAPOLOGETICALLY DELICIOUS.",
      icon: "Star",
      isFeatured: true,
      items: [
        {
          category: "",
          drinks: [
            { name: "DESI BLOODY MARY", price: "$14", description: "Vodka, tomato juice, house rasam spice mix. Garnished with mini vada.", isPopular: true, image: "/images/drinks/cocktails/desibloodymary.jpg", imagePlaceholder: "🍅" },
            { name: "JAMUNTINI", price: "$15", description: "Vodka, jamun (black plum) puree, lime. Tart, sweet & refreshing.", isPopular: true, image: "/images/drinks/cocktails/jamuntini.jpg", imagePlaceholder: "🍇" },
            { name: "NONGU COLADA", price: "$15", description: "Rum, coconut cream, pineapple, ice apple (nongu). Tropical & creamy.", isPopular: true, image: "/images/drinks/cocktails/nongucolada.jpg", imagePlaceholder: "🥥" },
            { name: "AAM PANNA MARGARITA", price: "$15", description: "Tequila, roasted mango, jaljeera, lime. Tangy, spicy & perfectly balanced.", isPopular: true, image: "/images/drinks/cocktails/aampanna.jpg", imagePlaceholder: "🥭" },
            { name: "CHENNAI MULE", price: "$14", description: "Vodka, ginger beer, lime, curry leaf syrup. A South Indian twist.", isPopular: false, image: "/images/drinks/cocktails/chennaimule.jpg", imagePlaceholder: "🫚" },
            { name: "MANGO CHILI MOJITO", price: "$14", description: "Rum, fresh mango, mint, lime, chili rim. Sweet, spicy & minty.", isPopular: false, image: "/images/drinks/cocktails/mangochili.jpg", imagePlaceholder: "🌶️" }
          ]
        }
      ]
    },
    {
      id: "classic-cocktails",
      title: "CLASSIC COCKTAILS",
      icon: "Cocktail",
      items: [
        {
          category: "MARGARITAS",
          drinks: [
            { name: "Classic Margarita", price: "$12", description: "", isPopular: false, image: "/images/drinks/cocktails/margarita.jpg", imagePlaceholder: "🍹" },
            { name: "Mango Margarita", price: "$13", description: "", isPopular: false, image: "/images/drinks/cocktails/mangomargarita.jpg", imagePlaceholder: "🥭" },
            { name: "Spicy Margarita", price: "$13", description: "", isPopular: false, image: "/images/drinks/cocktails/spicymargarita.jpg", imagePlaceholder: "🌶️" }
          ]
        },
        {
          category: "MOJITOS",
          drinks: [
            { name: "Classic Mojito", price: "$12", description: "", isPopular: false, image: "/images/drinks/cocktails/mojito.jpg", imagePlaceholder: "🍃" },
            { name: "Mango Mojito", price: "$13", description: "", isPopular: false, image: "/images/drinks/cocktails/mangomojito.jpg", imagePlaceholder: "🥭" },
            { name: "Passion Fruit Mojito", price: "$13", description: "", isPopular: false, image: "/images/drinks/cocktails/passionmojito.jpg", imagePlaceholder: "🍊" }
          ]
        },
        {
          category: "MARTINIS",
          drinks: [
            { name: "Espresso Martini", price: "$14", description: "", isPopular: false, image: "/images/drinks/cocktails/espressomartini.jpg", imagePlaceholder: "☕" },
            { name: "Lemon Drop Martini", price: "$13", description: "", isPopular: false, image: "/images/drinks/cocktails/lemondrop.jpg", imagePlaceholder: "🍋" },
            { name: "Jamuntini ★", price: "$15", description: "", isPopular: true, image: "/images/drinks/cocktails/jamuntini.jpg", imagePlaceholder: "🍇" }
          ]
        },
        {
          category: "WHISKEY FAVORITES",
          drinks: [
            { name: "Old Fashioned", price: "$13", description: "", isPopular: false, image: "/images/drinks/whiskey/oldfashioned.jpg", imagePlaceholder: "🥃" },
            { name: "Manhattan", price: "$13", description: "", isPopular: false, image: "/images/drinks/whiskey/manhattan.jpg", imagePlaceholder: "🥃" },
            { name: "Whiskey Sour", price: "$12", description: "", isPopular: false, image: "/images/drinks/whiskey/whiskeysour.jpg", imagePlaceholder: "🥃" }
          ]
        }
      ]
    },
    {
      id: "premium-spirits",
      title: "PREMIUM SPIRITS",
      icon: "Award",
      items: [
        {
          category: "WHISKEY",
          drinks: [
            { name: "Jameson", price: "$10", description: "", isPopular: false, image: "/images/drinks/spirits/jameson.jpg", imagePlaceholder: "🥃" },
            { name: "Jack Daniel's", price: "$10", description: "", isPopular: false, image: "/images/drinks/spirits/jackdaniels.jpg", imagePlaceholder: "🥃" },
            { name: "Crown Royal", price: "$11", description: "", isPopular: false, image: "/images/drinks/spirits/crownroyal.jpg", imagePlaceholder: "🥃" },
            { name: "Maker's Mark", price: "$11", description: "", isPopular: false, image: "/images/drinks/spirits/makersmark.jpg", imagePlaceholder: "🥃" }
          ]
        },
        {
          category: "VODKA",
          drinks: [
            { name: "Tito's", price: "$10", description: "", isPopular: false, image: "/images/drinks/spirits/titos.jpg", imagePlaceholder: "🍸" },
            { name: "Grey Goose", price: "$12", description: "", isPopular: false, image: "/images/drinks/spirits/greygoose.jpg", imagePlaceholder: "🍸" }
          ]
        },
        {
          category: "TEQUILA",
          drinks: [
            { name: "Casamigos Blanco", price: "$12", description: "", isPopular: false, image: "/images/drinks/spirits/casamigos.jpg", imagePlaceholder: "🍹" },
            { name: "Don Julio Blanco", price: "$14", description: "", isPopular: false, image: "/images/drinks/spirits/donjulio.jpg", imagePlaceholder: "🍹" }
          ]
        },
        {
          category: "SCOTCH",
          drinks: [
            { name: "Glenlivet 12", price: "$12", description: "", isPopular: false, image: "/images/drinks/spirits/glenlivet.jpg", imagePlaceholder: "🥃" },
            { name: "Macallan 12", price: "$15", description: "", isPopular: false, image: "/images/drinks/spirits/macallan.jpg", imagePlaceholder: "🥃" }
          ]
        },
        {
          category: "GIN",
          drinks: [
            { name: "Hendrick's", price: "$11", description: "", isPopular: false, image: "/images/drinks/spirits/hendricks.jpg", imagePlaceholder: "🍸" },
            { name: "Bombay Sapphire", price: "$10", description: "", isPopular: false, image: "/images/drinks/spirits/bombay.jpg", imagePlaceholder: "🍸" }
          ]
        },
        {
          category: "BOURBON",
          drinks: [
            { name: "Buffalo Trace", price: "$11", description: "", isPopular: false, image: "/images/drinks/spirits/buffalotrace.jpg", imagePlaceholder: "🥃" },
            { name: "Woodford Reserve", price: "$12", description: "", isPopular: false, image: "/images/drinks/spirits/woodford.jpg", imagePlaceholder: "🥃" }
          ]
        },
        {
          category: "RUM",
          drinks: [
            { name: "Bacardi", price: "$9", description: "", isPopular: false, image: "/images/drinks/spirits/bacardi.jpg", imagePlaceholder: "🍹" },
            { name: "Captain Morgan", price: "$9", description: "", isPopular: false, image: "/images/drinks/spirits/captainmorgan.jpg", imagePlaceholder: "🍹" }
          ]
        }
      ]
    },
    {
      id: "global-cocktails",
      title: "COCKTAILS FOR EVERY PALATE",
      icon: "Globe",
      items: [
        {
          category: "AMERICAN FAVORITES",
          drinks: [
            { name: "Long Island Iced Tea", price: "$14", description: "", isPopular: false, image: "/images/drinks/cocktails/longisland.jpg", imagePlaceholder: "🍹" },
            { name: "Whiskey Sour", price: "$13", description: "", isPopular: false, image: "/images/drinks/cocktails/whiskeysour.jpg", imagePlaceholder: "🥃" },
            { name: "Old Fashioned", price: "$13", description: "", isPopular: false, image: "/images/drinks/cocktails/oldfashioned.jpg", imagePlaceholder: "🥃" },
            { name: "Cosmopolitan", price: "$13", description: "", isPopular: false, image: "/images/drinks/cocktails/cosmopolitan.jpg", imagePlaceholder: "🍸" },
            { name: "Gin & Tonic", price: "$12", description: "", isPopular: false, image: "/images/drinks/cocktails/ginandtonic.jpg", imagePlaceholder: "🍸" }
          ]
        },
        {
          category: "MEXICAN FAVORITES",
          drinks: [
            { name: "Paloma", price: "$13", description: "", isPopular: false, image: "/images/drinks/cocktails/paloma.jpg", imagePlaceholder: "🍹" },
            { name: "Michelada", price: "$9", description: "", isPopular: false, image: "/images/drinks/cocktails/michelada.jpg", imagePlaceholder: "🍺" },
            { name: "Tequila Sunrise", price: "$13", description: "", isPopular: false, image: "/images/drinks/cocktails/tequilasunrise.jpg", imagePlaceholder: "🌅" },
            { name: "Spicy Tamarind Margarita", price: "$14", description: "", isPopular: false, image: "/images/drinks/cocktails/tamarindmargarita.jpg", imagePlaceholder: "🌶️" }
          ]
        },
        {
          category: "CHINESE INSPIRED",
          drinks: [
            { name: "Lychee Martini", price: "$14", description: "", isPopular: false, image: "/images/drinks/cocktails/lycheemartini.jpg", imagePlaceholder: "🍐" },
            { name: "Plum Wine Cooler", price: "$13", description: "", isPopular: false, image: "/images/drinks/cocktails/plumcooler.jpg", imagePlaceholder: "🍒" },
            { name: "Oolong Highball", price: "$13", description: "", isPopular: false, image: "/images/drinks/cocktails/oolonghighball.jpg", imagePlaceholder: "🍵" },
            { name: "Shanghai Mule", price: "$14", description: "", isPopular: false, image: "/images/drinks/cocktails/shanghaimule.jpg", imagePlaceholder: "🥃" }
          ]
        },
        {
          category: "GLOBAL CLASSICS",
          drinks: [
            { name: "Pina Colada", price: "$14", description: "", isPopular: false, image: "/images/drinks/cocktails/pinacolada.jpg", imagePlaceholder: "🍍" },
            { name: "Mai Tai", price: "$14", description: "", isPopular: false, image: "/images/drinks/cocktails/maitai.jpg", imagePlaceholder: "🍹" },
            { name: "Blue Lagoon", price: "$13", description: "", isPopular: false, image: "/images/drinks/cocktails/bluelagoon.jpg", imagePlaceholder: "💙" },
            { name: "Moscow Mule", price: "$13", description: "", isPopular: false, image: "/images/drinks/cocktails/moscowmule.jpg", imagePlaceholder: "🫚" }
          ]
        }
      ]
    },
    {
      id: "non-alcoholic",
      title: "NON-ALCOHOLIC SIGNATURE DRINKS",
      icon: "Coffee",
      items: [
        {
          category: "",
          drinks: [
            { name: "NONGU LEMONADE", price: "$7", description: "Ice apple, coconut water, fresh lemon.", isPopular: false, image: "/images/drinks/nonalcoholic/nongulemonade.jpg", imagePlaceholder: "🍋" },
            { name: "AAM PANNA COOLER", price: "$7", description: "Roasted mango, jaljeera, mint.", isPopular: false, image: "/images/drinks/nonalcoholic/aampanna.jpg", imagePlaceholder: "🥭" },
            { name: "MANGO LASSI", price: "$6", description: "Classic yogurt drink with mango.", isPopular: false, image: "/images/drinks/nonalcoholic/mangolassi.jpg", imagePlaceholder: "🥭" },
            { name: "MASALA SODA", price: "$5", description: "Indian spices, lemon, soda.", isPopular: false, image: "/images/drinks/nonalcoholic/masalasoda.jpg", imagePlaceholder: "🧂" },
            { name: "NANNARI LEMON SODA", price: "$6", description: "Traditional herbal root soda.", isPopular: false, image: "/images/drinks/nonalcoholic/nannari.jpg", imagePlaceholder: "🌿" },
            { name: "ROSE MILK", price: "$7", description: "Chilled rose milk. lightly sweet.", isPopular: false, image: "/images/drinks/nonalcoholic/rosemilk.jpg", imagePlaceholder: "🌹" },
            { name: "FILTER COFFEE MARTINI (Mocktail)", price: "$7", description: "Cold brew coffee, cardamom cream.", isPopular: false, image: "/images/drinks/nonalcoholic/filtercoffee.jpg", imagePlaceholder: "☕" }
          ]
        }
      ]
    }
  ],
  happyHour: {
    title: "HAPPY HOUR",
    days: "MONDAY-FRIDAY",
    time: "4PM-6PM",
    offers: [
      { item: "DRAFT BEER", varieties: "Modelo, Mango Cart, Michelob Ultra", price: "$6" },
      { item: "HOUSE WINE", varieties: "Red/White", price: "$8" },
      { item: "SIGNATURE COCKTAILS", varieties: "Select Cocktails", price: "$10" }
    ]
  }
};