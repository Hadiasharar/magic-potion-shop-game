// 1-START THE GAME

let playerName = prompt("Welcome, buddy! What is your name?");
let playerAge = Number(prompt("How old are you?"));
let validElements = ["fire", "water", "earth", "air"];
let favElement = "";let gold = 0; 
let brewedCount = 0; 
let helpedCustomers = 0; 
let attempts = 0;
let maxAttempts = 3;


while (attempts < maxAttempts) {
  favElement = prompt("What is your favorite element? (fire, water, earth, air)")
    .trim()
    .toLowerCase();

  if (validElements.includes(favElement)) {
    alert(`Welcome ${playerName}! At ${playerAge}, you're just the right age to master the powers of ${favElement}!`);
    break; 
  } else {
    attempts++;
    if (attempts < maxAttempts) {
      alert(`Invalid choice! Please select one of: fire, water, earth, air. 
        (${maxAttempts - attempts} tries left)`);
    } else {
      alert("Too many invalid attempts. Exiting selection...");
    }
  }
}

// 2-STOCK SETUP

let potions = ['Healing Potion', 'Mana Elixir', 'Invisibility Draft', 'Fire Resistance'];

let potionStock = {
  'Healing Potion': { quantity: 5, price: 10 },
  'Mana Elixir': { quantity: 3, price: 15 },
  'Invisibility Draft': { quantity: 2, price: 25 },
  'Fire Resistance': { quantity: 4, price: 20 }
};


// Helper: Show Menu
function showPotionMenu() {
  return potions.map((p, i) => `${i + 1}. ${p} (Stock: ${potionStock[p].quantity}, 
  Price: ${potionStock[p].price}g)`).join("\n");
}


// 3 - CUSTOMER ORDERS 

for (let i = 0; i < 3; i++) {
  let customerHere = prompt("A customer is here! Take their order? (yes/no)").toLowerCase();
  
  if (customerHere === "yes") {
    let menu = showPotionMenu();
    let order = prompt(`Which potion would they like?\n${menu}`);
    
    let chosenPotion;
    if (!isNaN(order) && order >= 1 && order <= potions.length) {
      chosenPotion = potions[order - 1];
    } else {
      chosenPotion = potions.find(p => p.toLowerCase() === order.toLowerCase());
    }

    if (chosenPotion) {
      if (potionStock[chosenPotion].quantity > 0) {
        potionStock[chosenPotion].quantity--;
        gold += potionStock[chosenPotion].price;
        helpedCustomers++;
        alert(`Sold 1 ${chosenPotion} for ${potionStock[chosenPotion].price}g!`);
      } else {
        alert(`Sorry, ${chosenPotion} is out of stock!`);
      }
    } else {
      alert("That potion doesn't exist!");
    }
  } else {
    alert("You wave goodbye to the customer.");
  }
}

// 4-BREWING POTIONS 

function brewPotion(potionName, amount) {
  if (potionStock[potionName]) {
    potionStock[potionName].quantity += amount;
    brewedCount += amount;
    alert(`You brewed ${amount} ${potionName}(s)!`);
  } else {
    alert("That potion doesn't exist in your recipe book!");
  }
}

let brewTimes = 0;
while (brewTimes < 3) {
  let brewChoice = prompt(`What potion would you like to brew?\n${potions.join(", ")}`);
  let brewAmount = Number(prompt("How many would you like to brew?"));
  brewPotion(brewChoice, brewAmount);
  brewTimes++;
}


let stockReport = "";
for (let potion in potionStock) {
  stockReport += `${potion}: ${potionStock[potion].quantity} left\n`;
}

alert(`End of Day Report:
Gold Earned: ${gold}g
Customers Helped: ${helpedCustomers}
Potions Brewed: ${brewedCount}
Remaining Stock:
${stockReport}

Great job, ${playerName}! You brewed ${brewedCount} potions and helped ${helpedCustomers}
 customers today!`);

