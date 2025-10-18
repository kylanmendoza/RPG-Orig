// Logical operators: || = or, && = and

let xp = 0;
let health = 100;
let gold = 50;
let currentWeaponIndex = 0;
let fighting;
let monsterHealth;
let inventory = ["stick"];


const button1 = document.querySelector("#button1");
const button2 = document.querySelector("#button2");
const button3 = document.querySelector("#button3");
const text = document.querySelector("#text");
const xpText = document.querySelector("#xpText");
const healthText = document.querySelector("#healthText");
const goldText = document.querySelector("#goldText");
const monsterStats = document.querySelector("#monsterStats");
const monsterName = document.querySelector("#monsterName");
const monsterHealthText = document.querySelector("#monsterHealth")
const weapons = [
  {name: 'stick', power: 5 },
  {name: 'dagger', power: 30 },
  {name: 'claw hammer', power: 50 },
  {name: 'sword', power: 100 }
];

const monsters = [
  {
    name: "slime", 
    level: 2, 
    health: 15 
  },
  {
    name: "fanged beast",
    level: 8, 
    health: 60
  },
  {
    name: "dragon", 
    level: 20, 
    health: 300 
  }
];



const locations = [
    {
        name: "town square",
        "button text": ["Go to store", "Go to cave", "Fight dragon"],
        "button functions": [goStore, goCave, fightDragon],
        text: "You are in the town square. You see a sign that says \"Store\".",

    },
    {
      name: "store",
      "button text": ["Buy 10 health (10 gold)", "Buy weapon (30 gold)", "Go to town square"],
      "button functions": [buyHealth, buyWeapon, goTown],
      text: "You enter the store."
    },
    {
      name: "cave",
      "button text": ["Fight slime", "Fight fanged beast", "Go to town square"],
      "button functions": [fightSlime, fightBeast, goTown],
      text: "You enter the cave. You see some monsters."      
    },
    {
      name: "fight",
      "button text": ["Attack", "Dodge", "Run"],
      "button functions": [attack, dodge, goTown],
      text: "You are fighting a monster."
    },
    {
      name: "kill monster",
      "button text": ["Go to town square", "Go to town square", "Go to town square"],
      "button functions": [goTown, goTown, easterEgg],
      text: 'The monster screams "Arg!" as it dies. You gain experience points and find gold.'
    },
    {
      name: "lose",
      "button text": ["REPLAY?", "REPLAY?", "REPLAY?"],
      "button functions": [restart, restart, restart],
      text: "You die. &#x2620;"
     },
     {
      name: "win",
      "button text": ["REPLAY?", "REPLAY?", "REPLAY?"],
      "button functions": [restart, restart, restart],
      text: "You defeat the dragon! YOU WIN THE GAME! &#x1F389;"
     },
     {
      name: "easter egg",
      "button text": ["2", "8", "Go to town square?"],
      "button functions": [pickTwo, pickEight, goTown],
      text: "You find a secret game. Pick a number above. Ten numbers will be randomly chosen between 0 and 10. If the number you choose matches one of the random numbers, you win!"
     }
];


/*  Pertains to "objects" in JS

const cat = {
    name: "Whiskers",
    "Number of legs": 4,
}

console.log(cat.name);
  OR
console.log(cat["Number of legs"]);
*/ 
// Output = "Whiskers" or 4 ^^


// initialize buttons
button1.onclick = goStore;
button2.onclick = goCave;
button3.onclick = fightDragon;



function update(location) {
    monsterStats.style.display = 'none';
    button1.innerText = location["button text"][0];
    button2.innerText = location["button text"][1];
    button3.innerText = location["button text"][2];
    button1.onclick = location["button functions"][0];
    button2.onclick = location["button functions"][1];
    button3.onclick = location["button functions"][2];

    // Use typing animation for text updates
    if (typeof typeText === 'function') {
        typeText(text, location.text);
    } else {
        text.innerHTML = location.text;
    }
}
function goTown() {
    update(locations[0]);
}

function goStore() {
    update(locations[1]);
}

function goCave() {
    update(locations[2]);
  }



function buyHealth() {
    if (gold >= 10) {
    gold -= 10;
    health += 10;
    goldText.innerText = gold;
    healthText.innerText = health;
    } else {
        if (typeof typeText === 'function') {
            typeText(text, "You do not have enough gold to buy health.");
        } else {
            text.innerText = "You do not have enough gold to buy health.";
        }
    }
  }

function buyWeapon() {
  if (currentWeaponIndex < weapons.length - 1) {
    if (gold >= 30) {
        gold -= 30;
        currentWeaponIndex++;
        goldText.innerText = gold;
        let newWeapon = weapons[currentWeaponIndex].name;
        let message = "You now have a " + newWeapon + ". In your inventory you have: " + inventory + ", " + newWeapon;
        inventory.push(newWeapon);
        if (typeof typeText === 'function') {
            typeText(text, message);
        } else {
            text.innerText = message;
        }
    } else {
      if (typeof typeText === 'function') {
          typeText(text, "You do not have enough gold to buy a weapon.");
      } else {
          text.innerText = "You do not have enough gold to buy a weapon.";
      }
    }
  } else {
    if (typeof typeText === 'function') {
        typeText(text, "You already have the most powerful weapon!");
    } else {
        text.innerText = "You already have the most powerful weapon!";
    }
    button2.innerText = "Sell weapon for 15 gold";
    button2.onclick = sellWeapon;
  }
}

function sellWeapon() {
  if (inventory.length > 1) {
    gold += 15;
    goldText.innerText = gold;
    let currentWeapon = inventory.shift(); // shift() method removes the first element from an array
    let message = "You sold a " + currentWeapon + ". In your inventory you have: " + inventory;
    if (typeof typeText === 'function') {
        typeText(text, message);
    } else {
        text.innerText = message;
    }
  } else {
    if (typeof typeText === 'function') {
        typeText(text, "Don't sell your only weapon!");
    } else {
        text.innerText = "Don't sell your only weapon!";
    }
  }
}




function fightSlime() {
  fighting = 0;
  goFight();
}

function fightBeast () {
  fighting = 1;
  goFight();
}

function fightDragon() {
  fighting = 2;
  goFight();
}

function goFight() {
  update(locations[3]);
  monsterHealth = monsters[fighting].health;
  monsterStats.style.display = "block";
  monsterName.innerText = monsters[fighting].name;
  monsterHealthText.innerText = monsterHealth;
}

function attack() {
  let message = "The " + monsters[fighting].name + " attacks.";
  message += " You attack it with your " + weapons[currentWeaponIndex].name + ".";
  health -= getMonsterAttackValue(monsters[fighting].level);
  if (isMonsterHit()) {
    monsterHealth -= weapons[currentWeaponIndex].power + Math.floor(Math.random() * xp) + 1;
  }  else {
    message += " You miss.";
  }

  if (Math.random() <= .1 && inventory.length !== 1) {
    /* "inventory.pop()" will remove the last item in the
    array AND return it so it appears in your string. */
    let brokenWeapon = inventory.pop();
    message += " Your " + brokenWeapon + " breaks.";
    currentWeaponIndex--;
  }

  if (typeof typeText === 'function') {
      typeText(text, message);
  } else {
      text.innerText = message;
  }

  // Math.random() = generates random # from 0 (inclusive) to 1 (exclusive)
  // Math.floor() = rounds a given number down to the nearest integer
  healthText.innerText = health;
  monsterHealthText.innerText = monsterHealth;
  if (health <= 0) {
    lose();
  } else if (monsterHealth <= 0) {
    defeatMonster();
    if (fighting === 2) {
      winGame();
    } else {
      defeatMonster();
      if (fighting === 2) {
        winGame();
      } else {
        defeatMonster();
      }
    }
  }
}

function getMonsterAttackValue(level) {
  /* This will set the monster's attack to five times their 
  level minus a random number between 0 and the player's xp */
  const hit = (level * 5) - (Math.floor(Math.random() * xp));
  return hit > 0 ? hit : 0;
}

function isMonsterHit() {
  return Math.random() > .2 || health < 20;
}


function dodge() {
  let message = "You dodge the attack from the " + monsters[fighting].name;
  if (typeof typeText === 'function') {
      typeText(text, message);
  } else {
      text.innerText = message;
  }
}

function defeatMonster() {
  gold += Math.floor(monsters[fighting].level * 6.7);
  xp += monsters[fighting].level;
  goldText.innerText = gold; 
  xpText.innerText = xp;
  update(locations[4]);
}

function lose() {
  update(locations[5]);
}

function winGame() {
  update(locations[6]);
}

function restart() {
  xp = 0;
  health = 100;
  gold = 50;
  currentWeaponIndex = 0;
  inventory = ["stick"];
  goldText.innerText = gold;
  healthText.innerText = health;
  xpText.innerText = xp;
  goTown();
}

function easterEgg() {
  update(locations[7]);
}

function pickTwo() {
  pick(2);
}

function pickEight() {
  pick(8);
}


function pick(guess) {
  const numbers = [];
  /* Inside your while loop, push a random number between 0 and 10 to the end of the numbers
  array. You can create this random number with "Math.floor(Math.random() * 11)" */
  while (numbers.length < 10) {
    numbers.push(Math.floor(Math.random() * 11));
  }
  let message = "You picked " + guess + ". Here are the numbers:\n"
  for (let i = 0; i < 10; i++) {
    message += numbers[i] + "\n"
  }
  if (numbers.includes(guess)) {
    message += "Right! You win 20 gold!";
    gold += 20;
    goldText.innerText = gold;
  } else {
    message += "Wrong! You lose 10 health!";
    health -= 10;
    healthText.innerText = health;
    if (health <= 0) {
      lose();
    }
  }

  if (typeof typeText === 'function') {
      typeText(text, message);
  } else {
      text.innerText = message;
  }
}



























