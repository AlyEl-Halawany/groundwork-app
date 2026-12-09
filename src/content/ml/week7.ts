import type { Unit } from "../types";

const C2 = "https://www.coursera.org/learn/advanced-learning-algorithms";

export const week7: Unit[] = [
  {
    id: "c2w4u1",
    title: "A tree is a sequence of questions",
    kicker: "Course 2, Week 4, Unit 1",
    minutes: 5,
    summary: "No weighted sums, no gradient descent. A decision tree asks one question at a time and follows the answer down.",
    covers: [
      "The tree model: nodes, branches and leaves",
      "Why this is a different family from everything so far",
      "How a prediction is made",
      "What trees are good and bad at",
    ],
    blocks: [
      {
        kind: "lead",
        text: "Every model so far computed a weighted sum. A decision tree does something else entirely: it asks a series of yes-or-no questions and follows the answers to a leaf.",
      },
      {
        kind: "analogy",
        text: "A triage nurse. First question: is the patient breathing? Then: is there chest pain? Each answer narrows the possibilities until one course of action is left. No arithmetic, just questions in the right order.",
      },
      {
        kind: "p",
        text: "A tree has one root node at the top, internal nodes that each test one feature, branches for the possible answers, and leaves at the bottom that hold the prediction.",
      },
      {
        kind: "p",
        text: "To predict, start at the root, answer the question, follow the branch, and repeat until you reach a leaf. The leaf's value is the answer.",
      },
      {
        kind: "example",
        title: "Classifying an animal in three questions",
        steps: [
          "Root: does it have feathers? Yes leads left, no leads right.",
          "Left branch: can it fly? Yes gives the leaf eagle, no gives the leaf penguin.",
          "Right branch: does it live in water? Yes gives dolphin, no gives dog.",
          "A penguin answers yes, then no, and lands on the leaf that says penguin. Three questions, no arithmetic.",
        ],
        result: "The depth of the tree bounds how many questions are asked. A tree of depth three asks at most three.",
      },
      { kind: "h", text: "Why this family is different" },
      {
        kind: "p",
        text: "There are no weights to learn and no cost surface to descend. Training a tree is a search over which feature to test at each node, and it is done greedily, one node at a time.",
      },
      {
        kind: "p",
        text: "That difference has consequences. Trees need no feature scaling, because a question only compares a value against a threshold. They can also capture a step change that a linear model would smooth over.",
      },
      {
        kind: "caveat",
        title: "A single tree is unstable",
        text: "Small changes in the training data can produce a completely different tree, because the choice at the root changes everything below it. A tree is also a piecewise constant function, so it cannot express a smooth relationship without many splits, and it extrapolates badly: outside the range of the training data it just repeats the nearest leaf. This instability is not a flaw in the implementation, and it is the reason the last unit of this week is about forests rather than single trees.",
      },
      {
        kind: "p",
        text: "The next question is the interesting one: with dozens of features and hundreds of possible thresholds, how does the algorithm decide which question to ask first?",
      },
    ],
    quiz: [
      {
        id: "q1",
        prompt: "How does a decision tree make a prediction?",
        options: [
          { id: "a", text: "By following a sequence of feature tests from the root to a leaf.", correct: true, why: "Each answer chooses a branch, and the leaf holds the answer." },
          { id: "b", text: "By computing a weighted sum of the features.", correct: false, why: "That is the model family from courses 1 and 2's earlier weeks." },
          { id: "c", text: "By finding the nearest training example.", correct: false, why: "That is nearest neighbors, a different method." },
          { id: "d", text: "By minimizing a cost with gradient descent.", correct: false, why: "Trees are trained by choosing splits, not by gradient descent." },
        ],
      },
      {
        id: "q2",
        prompt: "What sits in a leaf of a decision tree?",
        options: [
          { id: "a", text: "The prediction for examples that reach it.", correct: true, why: "Leaves are the endpoints, so they hold the answer: a class, or a number for regression trees." },
          { id: "b", text: "A feature test.", correct: false, why: "Tests belong to internal nodes." },
          { id: "c", text: "The training data.", correct: false, why: "The data informs the splits but is not stored at the leaves." },
          { id: "d", text: "A weight.", correct: false, why: "Trees have no weights." },
        ],
      },
      {
        id: "q3",
        prompt: "Why does a decision tree not need feature scaling?",
        options: [
          { id: "a", text: "Because each test compares one feature against a threshold, and the order of values is unchanged by a monotone rescale.", correct: true, why: "Scaling changes the numbers, not which examples fall on which side of a threshold." },
          { id: "b", text: "Because trees normalize the data internally.", correct: false, why: "No normalization is needed, so none is done." },
          { id: "c", text: "Because trees only use categorical features.", correct: false, why: "They handle continuous features with thresholds." },
          { id: "d", text: "Because trees do not use all the features.", correct: false, why: "Feature use is unrelated to scaling." },
        ],
      },
      {
        id: "q4",
        prompt: "What is a real weakness of a single decision tree?",
        options: [
          { id: "a", text: "It is unstable: a small change in the data can produce a very different tree.", correct: true, why: "The greedy choice at the root determines everything below it." },
          { id: "b", text: "It cannot handle more than two features.", correct: false, why: "It can test any number of features." },
          { id: "c", text: "It requires the labels to be numeric.", correct: false, why: "Classification trees handle categorical labels." },
          { id: "d", text: "It cannot be evaluated on held-out data.", correct: false, why: "It is evaluated like any other model." },
        ],
      },
      {
        id: "q5",
        prompt: "How is training a tree different from training a neural network?",
        options: [
          { id: "a", text: "Splits are chosen greedily, one node at a time, with no gradient descent.", correct: true, why: "The search is over which question to ask, not over continuous weights." },
          { id: "b", text: "Trees are trained by backpropagation.", correct: false, why: "There are no weights to differentiate." },
          { id: "c", text: "Trees require more epochs.", correct: false, why: "Epochs are a gradient descent concept." },
          { id: "d", text: "Trees use a cost function and an optimizer.", correct: false, why: "They use a purity criterion, chosen greedily." },
        ],
      },
    ],
    source: { label: "Watch the week on Coursera", url: C2 },
  },

  {
    id: "c2w4u2",
    title: "How a tree picks its question",
    kicker: "Course 2, Week 4, Unit 2",
    minutes: 5,
    summary: "At each node, try every split and keep the one that leaves the children purest. That is the whole learning algorithm.",
    covers: [
      "Purity as the goal",
      "The greedy search over features and thresholds",
      "Why the algorithm is greedy, and why that is fine",
      "Stopping rules and the risk of a huge tree",
    ],
    blocks: [
      {
        kind: "lead",
        text: "A good question is one whose answers separate the classes. The algorithm tries every candidate split and keeps whichever separates them best.",
      },
      {
        kind: "analogy",
        text: "Sorting a mixed bag of coins by feel. You could ask whether a coin is thick, or wide, or heavy. The best first question is the one that leaves each pile almost entirely one type, so the next question is easy.",
      },
      { kind: "h", text: "The loop" },
      {
        kind: "steps",
        items: [
          { label: "Start", text: "All training examples sit at the root, mixed." },
          { label: "Try", text: "For each feature, and each possible threshold on it, split the examples into a left and a right group." },
          { label: "Score", text: "Measure how pure the two groups are. A pure group holds only one class." },
          { label: "Keep the best", text: "Choose the split with the highest score, then repeat inside each child until a stopping rule fires." },
        ],
      },
      {
        kind: "p",
        text: "The score is usually information gain, which is the next unit. The idea does not depend on the exact formula: a split is good when the children are purer than the parent.",
      },
      { kind: "h", text: "Why greedy is acceptable" },
      {
        kind: "p",
        text: "Choosing the best split now is not guaranteed to produce the best tree overall, because a mediocre split might enable a much better one below it.",
      },
      {
        kind: "p",
        text: "Searching every possible tree is computationally impossible, so greedy is the practical choice, and it works well enough that every standard implementation does it.",
      },
      {
        kind: "example",
        title: "Two candidate splits",
        steps: [
          "Parent: 8 examples, 4 positive and 4 negative. Completely mixed.",
          "Split A on feature 1 puts 3 positive and 1 negative left, and 1 positive and 3 negative right. Both children are still mixed.",
          "Split B on feature 2 puts all 4 positives left and all 4 negatives right. Both children are pure.",
          "The algorithm keeps B, because its children are pure and A's are not.",
        ],
        result: "The scoring formula just makes that comparison precise for cases where no split is perfect.",
      },
      { kind: "h", text: "When to stop" },
      {
        kind: "list",
        items: [
          "A node is pure, so no further question can improve it.",
          "The node is below a maximum depth you set.",
          "The node has too few examples to split meaningfully.",
          "No split improves purity enough to be worth the extra complexity.",
        ],
      },
      {
        kind: "caveat",
        title: "An unconstrained tree will overfit",
        text: "Left alone, a tree keeps splitting until every training example sits in a pure leaf of its own. That tree has memorized the training set, and its accuracy on new data collapses. The two controls are pre-pruning, which stops growth with a depth or minimum-size limit, and post-pruning, which grows the tree and then cuts back branches that do not help on validation data. Both are the same bias-variance tradeoff from last week, expressed as tree size.",
      },
    ],
    quiz: [
      {
        id: "q1",
        prompt: "What makes a split good?",
        options: [
          { id: "a", text: "Its children are purer than the parent was.", correct: true, why: "The goal at each node is to separate the classes, and purity measures how well it did." },
          { id: "b", text: "It divides the examples exactly in half.", correct: false, why: "A balanced split can still leave both halves mixed." },
          { id: "c", text: "It uses the feature with the largest values.", correct: false, why: "Feature magnitude is irrelevant to the ordering of examples." },
          { id: "d", text: "It comes first in the column order.", correct: false, why: "Column order carries no information." },
        ],
      },
      {
        id: "q2",
        prompt: "Why is the tree grown greedily rather than optimally?",
        options: [
          { id: "a", text: "Because searching all possible trees is computationally infeasible.", correct: true, why: "Greedy search is the practical alternative, and it works well." },
          { id: "b", text: "Because greedy search is guaranteed optimal.", correct: false, why: "It is not; a worse split now could enable a better one below." },
          { id: "c", text: "Because trees cannot be evaluated.", correct: false, why: "They can be, and greedy growth is still the standard." },
          { id: "d", text: "Because purity is undefined for larger trees.", correct: false, why: "Purity is computed per node at any depth." },
        ],
      },
      {
        id: "q3",
        prompt: "What happens if you let a tree grow with no limits?",
        options: [
          { id: "a", text: "It fits the training set almost perfectly and overfits.", correct: true, why: "Every example ends up in its own leaf, which is memorization." },
          { id: "b", text: "It underfits.", correct: false, why: "Underfitting comes from trees that are too small." },
          { id: "c", text: "It stops early on its own.", correct: false, why: "Without a stopping rule it keeps splitting." },
          { id: "d", text: "It becomes a linear model.", correct: false, why: "It stays piecewise constant." },
        ],
      },
      {
        id: "q4",
        prompt: "Which of these is a legitimate stopping rule?",
        options: [
          { id: "a", text: "Stop when the node reaches a maximum depth.", correct: true, why: "Depth limits are the standard pre-pruning control." },
          { id: "b", text: "Stop when the loss is NaN.", correct: false, why: "That indicates a numerical failure, not a designed stop." },
          { id: "c", text: "Stop when accuracy on the training set reaches 100 percent.", correct: false, why: "That is precisely the overfitting point." },
          { id: "d", text: "Stop when the learning rate decays.", correct: false, why: "There is no learning rate in tree training." },
        ],
      },
      {
        id: "q5",
        prompt: "What is the difference between pre-pruning and post-pruning?",
        options: [
          { id: "a", text: "Pre-pruning stops growth early; post-pruning grows fully then cuts back weak branches.", correct: true, why: "Both control size, from opposite directions." },
          { id: "b", text: "Pre-pruning is for regression and post-pruning for classification.", correct: false, why: "Both apply to either task." },
          { id: "c", text: "Post-pruning removes features from the data.", correct: false, why: "It removes branches, not columns." },
          { id: "d", text: "They are the same thing under two names.", correct: false, why: "They act at different stages of training." },
        ],
      },
    ],
    source: { label: "Watch the week on Coursera", url: C2 },
  },

  {
    id: "c2w4u3",
    title: "Entropy and information gain",
    kicker: "Course 2, Week 4, Unit 3",
    minutes: 6,
    summary: "One formula that turns purity into a number, and the arithmetic of choosing a split with it.",
    covers: [
      "Entropy as a measure of mixture",
      "The formula and its three anchor values",
      "Information gain as the improvement from a split",
      "A worked comparison of two splits",
    ],
    blocks: [
      {
        kind: "lead",
        text: "Purity needs a number if a computer is going to compare splits. Entropy is that number, and information gain is how much of it a split removes.",
      },
      {
        kind: "analogy",
        text: "A bag of marbles. All red is boring: you know what you will draw. Half red and half blue is maximally uncertain. Entropy measures how surprised you should be by the next draw, and a split is good when it makes the children less surprising.",
      },
      {
        kind: "formula",
        text: "H(p) = -p log2(p) - (1 - p) log2(1 - p)",
        caption: "p is the fraction of positive examples in the node.",
      },
      {
        kind: "table",
        head: ["Fraction positive", "Entropy", "Meaning"],
        rows: [
          ["0 or 1", "0", "completely pure"],
          ["0.5", "1", "maximally mixed"],
          ["0.9", "0.47", "mostly one class"],
        ],
      },
      {
        kind: "p",
        text: "Those three anchors are worth memorizing, because they let you sanity-check any value you compute.",
      },
      { kind: "h", text: "From entropy to information gain" },
      {
        kind: "formula",
        text: "gain = H(parent) - (weighted average of H(left) and H(right))",
        caption: "Weighted by how many examples went to each side.",
      },
      {
        kind: "p",
        text: "The gain is how much uncertainty the split removed. A perfect split removes all of it and scores 1. A useless split removes nothing and scores 0.",
      },
      {
        kind: "example",
        title: "Two splits, scored",
        steps: [
          "Parent: 4 positive, 4 negative, so p = 0.5 and H = 1.",
          "Split A: left has 3 positive and 1 negative (p = 0.75, H = 0.81); right has 1 positive and 3 negative (p = 0.25, H = 0.81). Weighted average 0.81, so gain = 1 - 0.81 = 0.19.",
          "Split B: left has 4 positive and 0 negative (H = 0); right has 0 positive and 4 negative (H = 0). Weighted average 0, so gain = 1.",
          "The algorithm chooses B, and the numbers say why: it removed all of the uncertainty.",
        ],
        result: "Entropy turns the intuition about pure children into a comparison a computer can make over hundreds of candidate splits.",
      },
      {
        kind: "caveat",
        title: "Gain always rewards more splits",
        text: "Information gain is biased toward features with many distinct values, because a feature with a unique value per example can split into pure singletons and score a perfect gain while learning nothing that generalizes. That is why implementations use limits on tree size, and why some variants divide the gain by the split's own entropy to correct for it. Seeing a suspiciously perfect gain on an identifier-like column is a sign to drop that column, not to celebrate.",
      },
      {
        kind: "p",
        text: "One practical note: the base of the logarithm changes the scale but not the ranking, so the choice between log base 2 and the natural log does not change which split wins.",
      },
    ],
    quiz: [
      {
        id: "q1",
        prompt: "What is the entropy of a node with equal numbers of both classes?",
        options: [
          { id: "a", text: "1, the maximum for two classes.", correct: true, why: "At p = 0.5 the formula gives exactly 1, which is the most mixed a two-class node can be." },
          { id: "b", text: "0", correct: false, why: "Zero means pure." },
          { id: "c", text: "0.5", correct: false, why: "Half is the fraction of positives, not the entropy." },
          { id: "d", text: "It depends on the number of examples.", correct: false, why: "Entropy depends on the fraction, not the count." },
        ],
      },
      {
        id: "q2",
        prompt: "A node is entirely one class. What is its entropy?",
        options: [
          { id: "a", text: "0", correct: true, why: "There is no uncertainty about the next draw, so the entropy is zero." },
          { id: "b", text: "1", correct: false, why: "One is the maximum mixture, the opposite of this." },
          { id: "c", text: "Undefined", correct: false, why: "The formula handles p = 0 and p = 1 with the convention that 0 log 0 is 0." },
          { id: "d", text: "Equal to the number of examples.", correct: false, why: "Entropy is not a count." },
        ],
      },
      {
        id: "q3",
        prompt: "A split takes a parent with entropy 1 and produces two children with entropies 0.81 and 0.81, equally sized. What is the gain?",
        options: [
          { id: "a", text: "About 0.19", correct: true, why: "The weighted average is 0.81, and 1 minus 0.81 is 0.19." },
          { id: "b", text: "About 0.81", correct: false, why: "That is the child entropy, not the improvement." },
          { id: "c", text: "About 1.62", correct: false, why: "That adds the children rather than averaging them." },
          { id: "d", text: "Zero", correct: false, why: "The children are purer than the parent, so something was gained." },
        ],
      },
      {
        id: "q4",
        prompt: "Why can information gain be misleading with a feature that has a unique value for every example?",
        options: [
          { id: "a", text: "Because it can split into pure singletons and score a perfect gain while generalizing to nothing.", correct: true, why: "This is the bias of the measure toward many-valued features, and it is why identifiers must be dropped." },
          { id: "b", text: "Because such a feature cannot be split.", correct: false, why: "It can, trivially, one value per child." },
          { id: "c", text: "Because entropy is undefined for unique values.", correct: false, why: "It is defined; the result is just useless." },
          { id: "d", text: "Because the formula requires binary features.", correct: false, why: "It handles any number of branches." },
        ],
      },
      {
        id: "q5",
        prompt: "Does using natural log instead of log base 2 change which split is chosen?",
        options: [
          { id: "a", text: "No. It rescales every entropy by the same constant, so the ranking is unchanged.", correct: true, why: "A constant factor cannot reorder values." },
          { id: "b", text: "Yes, and base 2 is required.", correct: false, why: "The base is a convention for reporting, not a requirement." },
          { id: "c", text: "Yes, because entropy becomes negative.", correct: false, why: "The scale changes, not the sign." },
          { id: "d", text: "Only for regression trees.", correct: false, why: "The argument holds for any split scoring." },
        ],
      },
    ],
    source: { label: "Watch the week on Coursera", url: C2 },
  },
];
