// ═══════════════════════════════════════════════════════════════
//  PLANIFICATEUR DE LIVRAISONS — Force Brute vs Algorithme Glouton
// ═══════════════════════════════════════════════════════════════

// ─── DONNÉES DE BASE ────────────────────────────────────────────
const tasks = [
  { start: 1, end: 3 },
  { start: 2, end: 5 },
  { start: 4, end: 6 },
  { start: 6, end: 7 },
  { start: 5, end: 9 },
  { start: 8, end: 10 },
];


// ═══════════════════════════════════════════════════════════════
//  1. FORCE BRUTE
//  Explore toutes les combinaisons possibles (2^n sous-ensembles)
//  Complexité temporelle : O(2^n × n)
//  Complexité spatiale   : O(n) — profondeur de récursion
// ═══════════════════════════════════════════════════════════════

function bruteForceSolver(tasks) {
  let best = [];

  function isCompatible(selected, candidate) {
    return selected.every(
      (t) => candidate.end <= t.start || candidate.start >= t.end
    );
  }

  function explore(index, current) {
    if (current.length > best.length) {
      best = [...current];
    }
    for (let i = index; i < tasks.length; i++) {
      if (isCompatible(current, tasks[i])) {
        current.push(tasks[i]);
        explore(i + 1, current);
        current.pop();
      }
    }
  }

  explore(0, []);
  return best;
}


// ═══════════════════════════════════════════════════════════════
//  2. ALGORITHME GLOUTON
//  Trie par heure de fin, sélectionne la tâche compatible
//  qui se termine le plus tôt.
//  Complexité temporelle : O(n log n) — dominée par le tri
//  Complexité spatiale   : O(n)
// ═══════════════════════════════════════════════════════════════

function greedySolver(tasks) {
  const sorted = [...tasks].sort((a, b) => a.end - b.end);
  const selected = [];
  let lastEnd = -Infinity;

  for (const task of sorted) {
    if (task.start >= lastEnd) {
      selected.push(task);
      lastEnd = task.end;
    }
  }

  return selected;
}


// ═══════════════════════════════════════════════════════════════
//  UTILITAIRES
// ═══════════════════════════════════════════════════════════════

function printSection(title) {
  console.log(`\n${"═".repeat(60)}`);
  console.log(`  ${title}`);
  console.log("═".repeat(60));
}

function printTasks(tasks) {
  tasks.forEach((t) =>
    console.log(`    [${String(t.start).padStart(2)}h → ${String(t.end).padStart(2)}h]`)
  );
}

function generateRandomTasks(n, maxTime = 1000) {
  return Array.from({ length: n }, () => {
    const start = Math.floor(Math.random() * maxTime);
    const end   = start + Math.floor(Math.random() * 20) + 1;
    return { start, end };
  });
}

function isValidSelection(selected) {
  for (let i = 0; i < selected.length - 1; i++) {
    if (selected[i].end > selected[i + 1].start) return false;
  }
  return true;
}

function benchmark(label, fn, input) {
  const start = performance.now();
  const result = fn(input);
  const end = performance.now();
  return { label, count: result.length, time: (end - start).toFixed(3) };
}


// ═══════════════════════════════════════════════════════════════
//  ÉTAPE 1 — VALIDATION SUR L'EXEMPLE DE BASE
// ═══════════════════════════════════════════════════════════════

printSection("ÉTAPE 1 — VALIDATION SUR L'EXEMPLE DE BASE (6 tâches)");

const bruteResult  = bruteForceSolver(tasks);
const greedyResult = greedySolver(tasks);

console.log(`\n  Force Brute  → ${bruteResult.length} tâches sélectionnées :`);
printTasks(bruteResult);

console.log(`\n  Glouton      → ${greedyResult.length} tâches sélectionnées :`);
printTasks(greedyResult);

console.log(`\n  Résultats identiques : ${bruteResult.length === greedyResult.length ? "OUI ✓" : "NON ✗"}`);
console.log(`  Sélection valide (Brute)  : ${isValidSelection(bruteResult)  ? "OUI ✓" : "NON ✗"}`);
console.log(`  Sélection valide (Glouton): ${isValidSelection(greedyResult) ? "OUI ✓" : "NON ✗"}`);


// ═══════════════════════════════════════════════════════════════
//  ÉTAPE 2 — BENCHMARK (10 000 tâches)
// ═══════════════════════════════════════════════════════════════

printSection("ÉTAPE 2 — BENCHMARK (10 000 tâches aléatoires)");

const largeTasks = generateRandomTasks(10_000);

// Force brute sur 10 000 tâches = impossible (2^10000 combinaisons)
// On la limite à 20 tâches pour démontrer l'explosion exponentielle
const smallSample = largeTasks.slice(0, 20);

const bSmall = benchmark("Force Brute (20 tâches)", bruteForceSolver, smallSample);
const gSmall = benchmark("Glouton     (20 tâches)", greedySolver,     smallSample);
const gLarge = benchmark("Glouton  (10 000 tâches)", greedySolver,    largeTasks);

console.log(`\n  ${bSmall.label.padEnd(28)} → ${bSmall.count} tâches | ${bSmall.time} ms`);
console.log(`  ${gSmall.label.padEnd(28)} → ${gSmall.count} tâches | ${gSmall.time} ms`);
console.log(`  ${gLarge.label.padEnd(28)} → ${gLarge.count} tâches | ${gLarge.time} ms`);
console.log(`\n  Force brute sur 10 000 tâches : IMPOSSIBLE (2^10000 opérations)`);


// ═══════════════════════════════════════════════════════════════
//  ÉTAPE 3 — COMPARAISON
// ═══════════════════════════════════════════════════════════════

printSection("ÉTAPE 3 — COMPARAISON DES APPROCHES");

console.log(`
  ┌─────────────────────┬──────────────────┬──────────────────┐
  │ Critère             │ Force Brute      │ Glouton          │
  ├─────────────────────┼──────────────────┼──────────────────┤
  │ Temps               │ O(2^n × n)       │ O(n log n)       │
  │ Espace              │ O(n)             │ O(n)             │
  │ Scalabilité         │ ✗ Impossible >30 │ ✓ 10 000+ tâches │
  │ Lisibilité          │ Complexe         │ Simple           │
  │ Résultat garanti    │ Optimal (exact)  │ Optimal (prouvé) │
  │ Maintenance         │ Difficile        │ Facile           │
  └─────────────────────┴──────────────────┴──────────────────┘

  Analyse :
  • La force brute garantit le résultat exact mais devient inutilisable
    dès ~25-30 tâches (explosion combinatoire 2^n).
  • L'algorithme glouton produit le même résultat OPTIMAL (prouvé
    mathématiquement pour ce problème) en O(n log n) seulement.
  • En mémoire, les deux sont équivalents : O(n).
  • Le glouton est plus lisible, maintenable, et extensible.
`);


// ═══════════════════════════════════════════════════════════════
//  ÉTAPE 4 — RECOMMANDATION
// ═══════════════════════════════════════════════════════════════

printSection("ÉTAPE 4 — RECOMMANDATION");

console.log(`
  ► CHOIX : Algorithme Glouton

  Pour un système temps réel traitant des milliers de tâches/seconde,
  l'algorithme glouton est le seul choix viable. Il produit un résultat
  optimal (prouvé par l'échange d'arguments) en O(n log n), s'adapte
  à n'importe quel volume et reste simple à maintenir.

  La force brute reste utile uniquement pour :
    - Valider d'autres algorithmes sur de petits jeux de données (< 20 tâches)
    - Des problèmes où la solution gloutonne n'est PAS prouvée optimale
    - Des contextes de tests ou de recherche algorithmique
`);


// ═══════════════════════════════════════════════════════════════
//  ÉTAPE 5 (BONUS) — CAS LIMITES
// ═══════════════════════════════════════════════════════════════

printSection("ÉTAPE 5 (BONUS) — CAS LIMITES");

// Cas 1 : Toutes les tâches se chevauchent
const allOverlap = [
  { start: 1, end: 10 },
  { start: 2, end: 10 },
  { start: 3, end: 10 },
  { start: 4, end: 10 },
];

// Cas 2 : Aucune tâche ne se chevauche
const noOverlap = [
  { start: 1,  end: 3  },
  { start: 4,  end: 6  },
  { start: 7,  end: 9  },
  { start: 10, end: 12 },
];

// Cas 3 : Même heure de début
const sameStart = [
  { start: 2, end: 5 },
  { start: 2, end: 4 },
  { start: 2, end: 3 },
];

// Cas 4 : Même heure de fin
const sameEnd = [
  { start: 1, end: 5 },
  { start: 3, end: 5 },
  { start: 4, end: 5 },
];

const edgeCases = [
  { label: "Tout se chevauche   (4 tâches)", data: allOverlap },
  { label: "Rien ne chevauche   (4 tâches)", data: noOverlap  },
  { label: "Même heure de début (3 tâches)", data: sameStart  },
  { label: "Même heure de fin   (3 tâches)", data: sameEnd    },
];

console.log(`\n  ${"Cas".padEnd(35)} | Brute | Glouton | Cohérent`);
console.log(`  ${"─".repeat(35)}-+-------+---------+---------`);

for (const { label, data } of edgeCases) {
  const b = bruteForceSolver(data);
  const g = greedySolver(data);
  const match = b.length === g.length ? "OUI ✓" : "NON ✗";
  console.log(`  ${label.padEnd(35)} |   ${b.length}   |    ${g.length}    | ${match}`);
}

console.log(`
  Observations :
  • "Tout se chevauche"    → seule 1 tâche sélectionnable (correct)
  • "Rien ne chevauche"    → toutes les tâches sélectionnées (correct)
  • "Même heure de début"  → glouton choisit celle qui finit le plus tôt ✓
  • "Même heure de fin"    → glouton sélectionne la première dans l'ordre trié ✓
  → Les deux algorithmes restent cohérents sur tous les cas limites.
`);
