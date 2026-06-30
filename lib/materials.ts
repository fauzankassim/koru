import { addXP, recordActivity, XP_PER_MATERIAL } from "@/lib/gamification";

export interface PracticeQuestion {
  question: string;
  options: string[];
  correctIndex: number;
}

export interface Topic {
  title: string;
  explanation: string;
  diagram?: { blocks: { label: string; count?: number; color: string }[]; variant?: "dots" | "stacked" };
  steps?: string[]; // for Logical variant
}

export interface StyleContent {
  explanation: string;
  diagram?: { blocks: { label: string; count?: number; color: string }[]; variant?: "dots" | "stacked" };
  steps?: string[]; // for Logical variant
  topics?: Topic[]; // optional in-depth breakdown (Topic 1, 2, 3...) shown instead of the single explanation/diagram/steps above
  practice: PracticeQuestion[]; // 2-3 questions per style
}

export interface Material {
  id: number;
  title: string;
  subject: "Math" | "Language" | "Science";
  level: "Beginner" | "Intermediate" | "Advanced";
  grade: string;
  kssrStandard: string;
  description: string;
  visual: StyleContent;
  logical: StyleContent;
}

export const MATERIALS: Material[] = [
  {
    id: 1,
    title: "ABC Writing Practice",
    subject: "Language",
    level: "Beginner",
    grade: "1",
    kssrStandard: "KSSR L2.1",
    description: "Practice writing the alphabet with guided strokes.",
    visual: {
      explanation: "Letters are made of simple shapes — lines and curves. Look at the blocks below: each one represents a letter shape grouped by type.",
      diagram: {
        variant: "stacked",
        blocks: [
          { label: "Straight-line letters (A, E, F, H, I, L, T)", color: "bg-blue-400" },
          { label: "Curved letters (C, O, S, U)", color: "bg-amber-400" },
          { label: "Mixed letters (B, D, G, P, R)", color: "bg-green-400" },
        ],
      },
      practice: [
        {
          question: "Which group does the letter 'O' belong to, based on the blocks above?",
          options: ["Straight-line letters", "Curved letters", "Mixed letters", "None of these"],
          correctIndex: 1,
        },
        {
          question: "Which group does the letter 'H' belong to, based on the blocks above?",
          options: ["Straight-line letters", "Curved letters", "Mixed letters", "None of these"],
          correctIndex: 0,
        },
        {
          question: "Which group does the letter 'B' belong to, based on the blocks above?",
          options: ["Straight-line letters", "Curved letters", "Mixed letters", "None of these"],
          correctIndex: 2,
        },
      ],
    },
    logical: {
      explanation: "Letters follow a fixed order in the alphabet, and each one has a rule for how it's formed.",
      steps: [
        "The alphabet always goes A, B, C... Z in the same order.",
        "Uppercase letters start at the top line.",
        "Lowercase letters are usually smaller and sit on the baseline.",
        "Rule: practice each letter 3 times before moving to the next.",
      ],
      practice: [
        {
          question: "Following alphabetical order, what letter comes right after 'D'?",
          options: ["C", "E", "F", "B"],
          correctIndex: 1,
        },
        {
          question: "Following the order rule, what letter comes right before 'C'?",
          options: ["A", "B", "D", "E"],
          correctIndex: 1,
        },
      ],
    },
  },

  {
    id: 2,
    title: "Plants and Animals",
    subject: "Science",
    level: "Beginner",
    grade: "1",
    kssrStandard: "KSSR S5.1",
    description: "Discover the difference between living things around us.",
    visual: {
      explanation: "Living things can be grouped into two types. Look at the blocks below representing each group.",
      diagram: {
        variant: "stacked",
        blocks: [
          { label: "Plants (make their own food)", color: "bg-green-400" },
          { label: "Animals (need to eat plants/other animals)", color: "bg-amber-400" },
        ],
      },
      practice: [
        {
          question: "Based on the blocks above, which group makes its own food?",
          options: ["Animals", "Plants", "Both equally", "Neither"],
          correctIndex: 1,
        },
        {
          question: "Based on the blocks above, which group needs to eat other living things?",
          options: ["Plants", "Animals", "Both equally", "Neither"],
          correctIndex: 1,
        },
      ],
    },
    logical: {
      explanation: "Living things can be classified using a simple rule based on how they get food.",
      steps: [
        "Ask: does it make its own food using sunlight?",
        "If yes → it's a plant.",
        "If no, and it eats other living things → it's an animal.",
        "Rule: this one question sorts almost everything you'll see outside.",
      ],
      practice: [
        {
          question: "A cow eats grass and cannot make its own food. Following the rule, what is it?",
          options: ["A plant", "An animal", "Neither", "Both"],
          correctIndex: 1,
        },
        {
          question: "A tree makes its own food using sunlight. Following the rule, what is it?",
          options: ["A plant", "An animal", "Neither", "Both"],
          correctIndex: 0,
        },
      ],
    },
  },

  {
    id: 3,
    title: "Addition within 100",
    subject: "Math",
    level: "Intermediate",
    grade: "1",
    kssrStandard: "KSSR 2.2",
    description: "Build confidence adding numbers, from basic facts up to two-digit sums within 100.",
    visual: {
      explanation: "Addition means combining two groups into one bigger group. Work through the 3 topics below, following the real KSSR Year 1 sequence: first the concept, then basic facts, then bigger sums within 100.",
      topics: [
        {
          title: "Topic 1: Concepts of Addition (KSSR 2.1)",
          explanation: "Addition combines two amounts into one total. The '+' sign means 'combine', and the '=' sign means 'the total is'. We can describe this in words too — '6 and 3 makes 9'. Look at the two groups below: when we combine them, we count every square once.",
          diagram: {
            variant: "dots",
            blocks: [
              { label: "Group A", count: 4, color: "bg-blue-400" },
              { label: "Group B", count: 3, color: "bg-amber-400" },
            ],
          },
        },
        {
          title: "Topic 2: Basic Addition Facts (KSSR 2.2.1)",
          explanation: "Basic facts are small sums (within 10) that pupils should know instantly without counting one by one — like knowing 5 + 4 = 9 right away. Below, both groups together stay within 10, so the total can be recalled quickly.",
          diagram: {
            variant: "dots",
            blocks: [
              { label: "Group A", count: 5, color: "bg-blue-400" },
              { label: "Group B", count: 4, color: "bg-green-400" },
            ],
          },
        },
        {
          title: "Topic 3: Adding Two Numbers within 100 (KSSR 2.2.2)",
          explanation: "When a number is close to 10, it helps to 'borrow' from the other group to complete a full ten first, then add what's left over — this is the regrouping strategy used for sums beyond basic facts. Below, Group A (9) borrows 1 square from Group B (6) to become a full ten, leaving 5 in Group B. So 9 + 6 becomes 10 + 5 = 15.",
          diagram: {
            variant: "dots",
            blocks: [
              { label: "Group A → becomes a full ten", count: 9, color: "bg-blue-400" },
              { label: "Group B → gives 1 away, 5 remain", count: 6, color: "bg-amber-400" },
            ],
          },
        },
      ],
      practice: [
        {
          question: "Following Topic 1, what does the '+' sign mean?",
          options: ["Take away", "Combine two groups", "Compare two groups", "Divide a group"],
          correctIndex: 1,
        },
        {
          question: "Following Topic 2, what is 5 + 4 (a basic fact)?",
          options: ["8", "9", "10", "11"],
          correctIndex: 1,
        },
        {
          question: "Following Topic 3's regrouping method, what is 9 + 6?",
          options: ["14", "15", "16", "17"],
          correctIndex: 1,
        },
      ],
    },
    logical: {
      explanation: "Addition follows a set of rules from the real KSSR Year 1 sequence: first the concept, then basic facts, then sums within 100 using regrouping.",
      topics: [
        {
          title: "Topic 1: The Addition Rule (KSSR 2.1)",
          explanation: "Addition combines two amounts into one total, and the order doesn't matter — 4 + 3 gives the same answer as 3 + 4. This is called the 'commutative rule'.",
          steps: [
            "Rule: a + b = b + a (order doesn't change the total).",
            "Example: 4 + 3 = 7, and 3 + 4 = 7.",
            "This means you can start with the bigger number to make counting on easier.",
          ],
        },
        {
          title: "Topic 2: Knowing Basic Facts (KSSR 2.2.1)",
          explanation: "Basic facts are small sums (within 10) that should be recalled instantly, without recounting from zero each time. Counting on from the bigger number is a useful first strategy before facts become automatic.",
          steps: [
            "Rule: start at the larger number, then count up by the smaller number.",
            "Example: 5 + 4 → start at 5, count up 4 more: 6, 7, 8, 9.",
            "So 5 + 4 = 9. With practice, this becomes instant recall.",
          ],
        },
        {
          title: "Topic 3: Adding within 100 with Regrouping (KSSR 2.2.2)",
          explanation: "When a number is close to 10, round it up first, then adjust — this rule turns harder sums into easy 'add to 10' sums, and is the basis for adding two-digit numbers within 100.",
          steps: [
            "Rule: if a number is close to 10, round it up first.",
            "Example: 9 + 6 → think of 9 as (10 - 1).",
            "So 9 + 6 = 10 + 6 - 1 = 15.",
            "Apply this rounding trick to any addition close to a multiple of 10.",
          ],
        },
      ],
      practice: [
        {
          question: "Following Topic 1's rule, what is 3 + 4 if 4 + 3 = 7?",
          options: ["6", "7", "8", "9"],
          correctIndex: 1,
        },
        {
          question: "Using Topic 2's 'counting on' method, what is 5 + 4?",
          options: ["8", "9", "10", "11"],
          correctIndex: 1,
        },
        {
          question: "Using Topic 3's rounding rule, what is 8 + 7? (Hint: think of 8 as 10 - 2)",
          options: ["13", "14", "15", "16"],
          correctIndex: 2,
        },
      ],
    },
  },

  {
    id: 4,
    title: "Simple Sentences",
    subject: "Language",
    level: "Intermediate",
    grade: "1",
    kssrStandard: "KSSR L3.2",
    description: "Construct simple, clear sentences with proper structure.",
    visual: {
      explanation: "A sentence is built from blocks: a subject block and a verb block, placed in order.",
      diagram: {
        variant: "stacked",
        blocks: [
          { label: "Subject (The cat)", color: "bg-blue-400" },
          { label: "Verb (sleeps)", color: "bg-amber-400" },
        ],
      },
      practice: [
        {
          question: "Looking at the block order above, which part comes first in a sentence?",
          options: ["The verb", "The subject", "Neither matters", "The full stop"],
          correctIndex: 1,
        },
        {
          question: "Looking at the block order above, which part comes second in a sentence?",
          options: ["The subject", "The verb", "Neither matters", "The full stop"],
          correctIndex: 1,
        },
      ],
    },
    logical: {
      explanation: "A simple sentence always follows the same structure rule.",
      steps: [
        "Rule: Subject + Verb (+ optional extra detail).",
        "Example: 'The dog' (subject) + 'runs' (verb) = 'The dog runs.'",
        "Always start with a capital letter.",
        "Always end with a full stop.",
      ],
      practice: [
        {
          question: "Following the Subject + Verb rule, which is a complete simple sentence?",
          options: ["Runs the dog", "The dog runs", "Dog the runs", "Runs dog the"],
          correctIndex: 1,
        },
        {
          question: "Following the capitalization rule, which sentence is correctly written?",
          options: ["the dog runs.", "The dog runs.", "The Dog Runs", "the Dog runs."],
          correctIndex: 1,
        },
      ],
    },
  },

  {
    id: 5,
    title: "Repeated Addition",
    subject: "Math",
    level: "Advanced",
    grade: "1",
    kssrStandard: "KSSR 2.5",
    description: "Learn to write number sentences of repeated addition in twos, fives, tens and fours — the foundation for multiplication.",
    visual: {
      explanation: "Repeated addition means adding the same number over and over. KSSR Year 1 focuses on repeated addition in twos, fives, tens and fours — this is the concept that leads into multiplication in later years. Work through the 3 topics below.",
      topics: [
        {
          title: "Topic 1: What is Repeated Addition?",
          explanation: "Repeated addition means adding equal groups together, one after another. Instead of writing 3 + 3 + 3 + 3, we group it as '4 groups of 3'. Count the squares below: there are 4 equal groups of 3.",
          diagram: {
            variant: "dots",
            blocks: [
              { label: "Group 1", count: 3, color: "bg-blue-400" },
              { label: "Group 2", count: 3, color: "bg-blue-400" },
              { label: "Group 3", count: 3, color: "bg-blue-400" },
              { label: "Group 4", count: 3, color: "bg-blue-400" },
            ],
          },
        },
        {
          title: "Topic 2: Repeated Addition in Twos and Fives",
          explanation: "KSSR Year 1 starts repeated addition with twos and fives, since these are easy to skip-count. Below, 3 groups of 2 are added together: 2 + 2 + 2.",
          diagram: {
            variant: "dots",
            blocks: [
              { label: "Group 1 (of 2)", count: 2, color: "bg-green-400" },
              { label: "Group 2 (of 2)", count: 2, color: "bg-green-400" },
              { label: "Group 3 (of 2)", count: 2, color: "bg-green-400" },
            ],
          },
        },
        {
          title: "Topic 3: Repeated Addition in Tens and Fours",
          explanation: "After twos and fives, KSSR Year 1 extends repeated addition to tens and fours. Below, 3 groups of 4 are added together: 4 + 4 + 4. Understanding this 'equal groups' idea is exactly what multiplication will build on in later years.",
          diagram: {
            variant: "dots",
            blocks: [
              { label: "Group 1 (of 4)", count: 4, color: "bg-amber-400" },
              { label: "Group 2 (of 4)", count: 4, color: "bg-amber-400" },
              { label: "Group 3 (of 4)", count: 4, color: "bg-amber-400" },
            ],
          },
        },
      ],
      practice: [
        {
          question: "Following Topic 1, what repeated addition matches '4 groups of 3'?",
          options: ["4 + 4 + 4", "3 + 3 + 3 + 3", "3 + 4", "4 + 3 + 3"],
          correctIndex: 1,
        },
        {
          question: "Following Topic 2, what is 2 + 2 + 2 (3 groups of 2)?",
          options: ["4", "5", "6", "7"],
          correctIndex: 2,
        },
        {
          question: "Following Topic 3, what is 4 + 4 + 4 (3 groups of 4)?",
          options: ["8", "10", "12", "14"],
          correctIndex: 2,
        },
      ],
    },
    logical: {
      explanation: "Repeated addition follows a set of rules from KSSR Year 1: write the number sentence, then recognize the pattern of equal groups. Work through the 3 topics below in order.",
      topics: [
        {
          title: "Topic 1: The Repeated-Addition Rule",
          explanation: "Repeated addition means adding the same number a fixed number of times, and writing it as a single number sentence instead of one long sum.",
          steps: [
            "Rule: 'b groups of a' means adding 'a' to itself 'b' times.",
            "Example: 4 groups of 3 = 3 + 3 + 3 + 3 = 12.",
            "Writing it as a number sentence makes equal groups easier to spot and check.",
          ],
        },
        {
          title: "Topic 2: Skip-Counting in Twos and Fives",
          explanation: "KSSR Year 1 starts with twos and fives because they're the easiest to skip-count aloud, which helps pupils check their repeated addition quickly.",
          steps: [
            "Rule: skip-counting in 2s goes 2, 4, 6, 8, 10...",
            "Example: 2 + 2 + 2 = 6, which matches the 3rd step in the 2s pattern.",
            "Skip-counting in 5s goes 5, 10, 15, 20...",
          ],
        },
        {
          title: "Topic 3: Skip-Counting in Tens and Fours",
          explanation: "After twos and fives, the same skip-counting rule extends to tens and fours — building the foundation pupils will use for multiplication tables in later years.",
          steps: [
            "Rule: skip-counting in 4s goes 4, 8, 12, 16...",
            "Example: 4 + 4 + 4 = 12, which matches the 3rd step in the 4s pattern.",
            "Skip-counting in 10s goes 10, 20, 30, 40...",
          ],
        },
      ],
      practice: [
        {
          question: "Using Topic 1's rule, how is '3 groups of 5' written as repeated addition?",
          options: ["5 + 5 + 5", "3 + 3 + 3 + 3 + 3", "5 + 3", "3 + 5 + 5"],
          correctIndex: 0,
        },
        {
          question: "Using Topic 2's skip-counting pattern (2, 4, 6, 8...), what comes after 8?",
          options: ["9", "10", "11", "12"],
          correctIndex: 1,
        },
        {
          question: "Using Topic 3's skip-counting pattern (4, 8, 12...), what is the 4th step?",
          options: ["14", "15", "16", "17"],
          correctIndex: 2,
        },
      ],
    },
  },

  {
    id: 6,
    title: "Story Writing",
    subject: "Language",
    level: "Advanced",
    grade: "1",
    kssrStandard: "KSSR L4.5",
    description: "Craft creative short stories with a clear beginning and end.",
    visual: {
      explanation: "A story is built from 3 connected blocks, in order from left to right.",
      diagram: {
        variant: "stacked",
        blocks: [
          { label: "Beginning (introduce character & place)", color: "bg-blue-400" },
          { label: "Middle (something happens)", color: "bg-amber-400" },
          { label: "End (how it's resolved)", color: "bg-green-400" },
        ],
      },
      practice: [
        {
          question: "Based on the blocks above, where does 'something happens' belong?",
          options: ["Beginning", "Middle", "End", "It doesn't belong anywhere"],
          correctIndex: 1,
        },
        {
          question: "Based on the blocks above, where does 'how it's resolved' belong?",
          options: ["Beginning", "Middle", "End", "It doesn't belong anywhere"],
          correctIndex: 2,
        },
      ],
    },
    logical: {
      explanation: "A story follows a fixed 3-part structure rule.",
      steps: [
        "Step 1: Introduce who the character is and where they are.",
        "Step 2: Introduce a problem or event that changes things.",
        "Step 3: Resolve the problem — show how it ends.",
        "Rule: every part must connect logically to the one before it.",
      ],
      practice: [
        {
          question: "Following the 3-step structure, what should come right after introducing the character?",
          options: ["The ending", "A problem or event", "Nothing else is needed", "Start a new character"],
          correctIndex: 1,
        },
        {
          question: "Following the 3-step structure, what should come right after the problem or event?",
          options: ["Introduce the character again", "Resolve the problem", "Nothing else is needed", "Start a new story"],
          correctIndex: 1,
        },
      ],
    },
  },

  {
    id: 7,
    title: "Ecosystems",
    subject: "Science",
    level: "Advanced",
    grade: "1",
    kssrStandard: "KSSR S7.1",
    description: "Explore how living things depend on each other to survive.",
    visual: {
      explanation: "An ecosystem connects living things in a chain. Each block below depends on the one before it.",
      diagram: {
        variant: "stacked",
        blocks: [
          { label: "Sunlight → feeds Algae", color: "bg-amber-300" },
          { label: "Algae → eaten by Insects", color: "bg-green-400" },
          { label: "Insects → eaten by Fish", color: "bg-blue-400" },
        ],
      },
      practice: [
        {
          question: "Looking at the chain above, what do insects depend on for food?",
          options: ["Sunlight directly", "Algae", "Fish", "Nothing"],
          correctIndex: 1,
        },
        {
          question: "Looking at the chain above, what do fish depend on for food?",
          options: ["Sunlight directly", "Algae", "Insects", "Nothing"],
          correctIndex: 2,
        },
      ],
    },
    logical: {
      explanation: "An ecosystem follows a dependency rule — each link relies on the one before it.",
      steps: [
        "Rule: if one link in the chain disappears, every link after it is affected.",
        "Example: sunlight → algae → insects → fish.",
        "If algae disappear, insects lose their food source.",
        "If insects then disappear, fish lose theirs too.",
      ],
      practice: [
        {
          question: "Following the dependency rule, if algae disappeared, who would be affected first?",
          options: ["The sun", "Insects", "Nothing changes", "Fish only"],
          correctIndex: 1,
        },
        {
          question: "Following the dependency rule, if insects disappeared, who would lose their food source?",
          options: ["Algae", "Sunlight", "Fish", "Nothing changes"],
          correctIndex: 2,
        },
      ],
    },
  },
];

export function getMaterialsByGradeSubjectLevel(
  grade: string,
  subject: Material["subject"],
  level: Material["level"]
) {
  return MATERIALS.filter((m) => m.grade === grade && m.subject === subject && m.level === level);
}

export function getMaterialById(id: number) {
  return MATERIALS.find((m) => m.id === id) ?? null;
}

function completedKey(childId: string) {
  return `koru_completed_materials_${childId}`;
}

export function getCompletedIds(childId: string): number[] {
  if (typeof window === "undefined") return [];
  const raw = localStorage.getItem(completedKey(childId));
  return raw ? JSON.parse(raw) : [];
}

export function getCompletedCountBySubject(childId: string, grade: string, subject: Material["subject"]): {
  completed: number;
  total: number;
} {
  const completedIds = new Set(getCompletedIds(childId));
  const subjectMaterials = MATERIALS.filter((m) => m.grade === grade && m.subject === subject);
  const completed = subjectMaterials.filter((m) => completedIds.has(m.id)).length;
  return { completed, total: subjectMaterials.length };
}

export function markMaterialComplete(childId: string, id: number) {
  const completed = getCompletedIds(childId);
  if (!completed.includes(id)) {
    completed.push(id);
    localStorage.setItem(completedKey(childId), JSON.stringify(completed));
    addXP(childId, XP_PER_MATERIAL);
    recordActivity(childId);
  }
  return completed;
}

export function isMaterialComplete(childId: string, id: number): boolean {
  return getCompletedIds(childId).includes(id);
}