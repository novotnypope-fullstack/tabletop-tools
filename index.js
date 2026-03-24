function canCastSpell(isSpellPrepared, hasScroll) {
  return isSpellPrepared || hasScroll;
}

function isHidden(hiding, aware) {
  return hiding || !aware;
}

function doesStrikeHit(attack, ac) {
  return attack >= ac;
}

function doesStrikeCrit(attack, ac) {
  return attack >= ac + 10;
}

function heal(maxHp, currentHp, healAmount) {
  const healed = currentHp + healAmount;
  return healed > maxHp ? maxHp : healed;
}

function getProficiencyBonus(level, rank) {
  if (rank === "untrained") return 0;
  if (rank === "trained") return level + 2;
  if (rank === "expert") return level + 4;
  if (rank === "master") return level + 6;
  if (rank === "legendary") return level + 8;
}

function getCoverBonus(behindObstacle, takingCover) {
  if (!behindObstacle) return 0;
  if (takingCover) return 4;
  return 2;
}

function getRemainingHp(maxHp, currentHp, damage) {
  if (damage >= maxHp * 2) return -1;
  const remaining = currentHp - damage;
  return remaining < 0 ? 0 : remaining;
}

function canSee(light, vision) {
  if (vision === "dark") return true;
  if (vision === "low-light") return light === "bright" || light === "dim";
  return light === "bright";
}

function getStrikeDamage(attack, ac, damage) {
  if (!doesStrikeHit(attack, ac)) return 0;
  if (doesStrikeCrit(attack, ac)) return damage * 2;
  return damage;
}
