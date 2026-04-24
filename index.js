/**
 * A wizard can cast a spell if they have the spell prepared.
 * They can also cast it from a scroll even if it is not prepared.
 * @param {boolean} isSpellPrepared - whether the spell is prepared
 * @param {boolean} hasScroll - whether the wizard has a scroll of the spell
 * @returns {boolean} whether the wizard can cast the spell
 */
function canCastSpell(isSpellPrepared, hasScroll) {
  return isSpellPrepared || hasScroll;
}
console.log(canCastSpell(true, false));

/**
 * A creature is hidden from an observer if it is actively hiding
 * or if the observer is not aware of it.
 * @param {boolean} hiding - whether the creature is actively hiding
 * @param {boolean} aware - whether the observer is aware of the creature
 * @returns {boolean} whether the creature is hidden from the observer
 */
function isHidden(hiding, aware) {
  return hiding || !aware;
}
// creature is not hiding, and the guard is aware
let hiddingStatus = isHidden(false, true);

console.log("Is the creature hidden?", hiddingStatus);

/**
 * A strike hits if the attack value is greater than or equal
 * to the target's armor class (AC).
 * @param {number} attack - the attack value
 * @param {number} ac - the armor class to beat
 * @returns {boolean} whether the strike hits
 */
function doesStrikeHit(attack, ac) {
  return attack >= ac;
}
//the strike did not hit
let strikeHit = doesStrikeHit(29, 31);
if (strikeHit === true) {
  console.log("the strike hit");
} else {
  console.log("The strike did not hit");
}

/**
 * A strike is a critical hit if the attack value is at least
 * 10 greater than the target's armor class (AC).
 * @param {number} attack - the attack value
 * @param {number} ac - the armor class to beat
 * @returns {boolean} whether the strike is a critical hit
 */
function doesStrikeCrit(attack, ac) {
  return attack >= ac + 10;
}
//the strike was critical
let strike = doesStrikeCrit(100, 90);
if (strike === true) {
  console.log("the strike was critical");
} else {
  console.log("The strike was not critical");
}

/**
 * A creature can restore hit points (HP) by healing,
 * but its total HP cannot exceed its maximum HP.
 * @param {number} maxHp - maximum hit points
 * @param {number} currentHp - current hit points
 * @param {number} healAmount - amount to heal
 * @returns {number} total hit points after healing
 */
function heal(maxHp, currentHp, healAmount) {
  let newHp = currentHp + healAmount;
  //must return the smallest between new and allowed
  return Math.min(newHp, maxHp);
}
//got 100 total but cant pass 100, so shows the max
let total = heal(100, 60, 50);
console.log("the new HP is", total);

/**
 * When a character uses a skill they have proficiency in,
 * they get to add a bonus to their attempt.
 *
 * | Rank       | Bonus     |
 * | ---        | ---       |
 * | untrained  | 0         |
 * | trained    | level + 2 |
 * | expert     | level + 4 |
 * | master     | level + 6 |
 * | legendary  | level + 8 |
 *
 * @param {number} level - level of the character
 * @param {string} rank - character's proficiency rank
 * @returns {number} the character's proficiency bonus
 */
function getProficiencyBonus(level, rank) {
  const bonus = {
    untrained: 0,
    trained: 2,
    expert: 4,
    master: 6,
    legendary: 8,
  };
  if (rank === "untrained") {
    return 0;
  } else {
    return level + bonus[rank];
  }
}
let superRock = getProficiencyBonus(360, "master");
console.log("Super Rock is:", superRock);

/**
 * A creature can get a bonus to its armor class (AC) by taking cover.
 * If the creature is behind an obstacle, it gets a +2 bonus to its AC,
 * unless the creature is actively taking cover, in which case it gets
 * a +4 bonus to its AC.
 * A creature that is not behind an obstacle gets no bonus to its AC.
 * @param {boolean} behindObstacle - whether the creature is behind an obstacle
 * @param {boolean} takingCover - whether the creature is actively taking cover
 * @returns {number} the cover bonus to AC
 */
function getCoverBonus(behindObstacle, takingCover) {
  // taking the extreemes
  if (!behindObstacle) {
    return 0;
  }
  if (takingCover) {
    return 4;
  } else {
    return 2;
  }
}
let creatureBonus = getCoverBonus(true, false);
console.log(`The creature got ${creatureBonus} bonus points`);

/**
 * A creature's current hit points (HP) is reduced by taking damage.
 * If the damage taken is greater than or equal to double its maximum
 * HP, the creature dies instantly.
 * A creature's HP cannot go below 0 unless it is dead.
 * @param {number} maxHp - maximum hit points
 * @param {number} currentHp - current hit points
 * @param {number} damage - damage taken
 * @returns {number} -1 if the creature dies instantly
 * @returns {number} 0 if the creature's HP drops to 0 or below
 * @returns {number} the creature's remaining HP after taking damage
 */
function getRemainingHp(maxHp, currentHp, damage) {
  if (damage >= maxHp * 2) {
    return -1;
  }
  let remainingHp = currentHp - damage;
  if (remainingHp <= 0) {
    return 0;
  } else {
    return remainingHp;
  }
}
let newHp = getRemainingHp(100, 20, 250);
console.log(`The creature status is: ${newHp}`);

/**
 * All creatures can see in bright light.
 * Creatures with low-light vision can also see in dim light.
 * Creatures with darkvision can see in all light conditions.
 * @param {string} light - light condition: "bright", "dim", or "dark"
 * @param {string} vision - vision type: "average", "low-light", or "dark"
 * @returns {boolean} whether the creature can see
 */
function canSee(light, vision) {
  if (light === "bright") {
    return true;
  }
  if (vision === "low-light" && light === "dim") {
    return true;
  }
  if (vision === "dark") {
    return true;
  } else {
    return false;
  }
}
let visionStatus = canSee("bright", "dark");
console.log(`the creature can see: ${visionStatus}`);

/**
 * A strike deals damage if it hits, unless the strike is a critical hit,
 * in which case it deals double damage.
 * If the strike does not hit, it deals 0 damage.
 * Hint: you can use the functions you wrote above :)
 * @param {number} attack - the attack value
 * @param {number} ac - the armor class to beat
 * @param {number} damage - damage on a normal hit
 * @returns {number} damage dealt by the strike
 */
function getStrikeDamage(attack, ac, damage) {
  if (attack >= ac + 10) {
    return damage * 2;
  }
  if (attack >= ac) {
    return damage;
  } else {
    return 0;
  }
}
//should show double the hit
let strikeDamage = getStrikeDamage(100, 60, 130);
console.log("the damage is", strikeDamage);
