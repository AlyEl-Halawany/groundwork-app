import type { Unit } from "../types";

const C2 = "https://www.coursera.org/learn/advanced-learning-algorithms";

const week7Base: Unit[] = [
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

const week7bExtra: Unit[] = [
  {
    id: "c2w4u4",
    title: "Features a tree cannot take as-is",
    kicker: "Course 2, Week 4, Unit 4",
    minutes: 6,
    summary: "Category labels and continuous numbers both need a small translation before a tree can ask a question about them.",
    covers: [
      "Why a category label cannot be fed in as a number",
      "One-hot encoding, and how many columns it costs",
      "Splitting a continuous feature on thresholds",
      "Which thresholds are worth trying",
    ],
    blocks: [
      {
        kind: "lead",
        text: "A tree asks whether something is true. That works directly on a yes-or-no feature, and needs a small translation for a category name or a continuous number.",
      },
      {
        kind: "analogy",
        text: "Sorting shirts into drawers. If you label the drawers 1, 2 and 3, you have accidentally claimed that drawer 3 is more than drawer 1, and that 2 is halfway between them. One-hot encoding gives each drawer its own labeled button instead of a number.",
      },
      { kind: "h", text: "The category problem" },
      {
        kind: "p",
        text: "Encode ear shape as 1 for pointy, 2 for floppy and 3 for oval, and you have told the model that floppy is twice pointy, and that pointy and oval are on opposite ends of a scale. Neither statement is true.",
      },
      {
        kind: "p",
        text: "One-hot encoding replaces the single column with one column per category. Pointy becomes 1,0,0. Floppy becomes 0,1,0. Oval becomes 0,0,1. Now no order is implied, and a tree can test any single column.",
      },
      {
        kind: "example",
        title: "Three categories, four rows",
        steps: [
          "Original column: pointy, floppy, oval, floppy.",
          "After one-hot: three columns, one per category, each holding 1 for a match and 0 otherwise.",
          "Row 2 reads 0, 1, 0 and row 4 reads 0, 1, 0 as well, which is correct: they are the same category.",
          "A tree can now split on 'is floppy' as a single clean question.",
        ],
        result: "The cost is one column per category, which grows fast on a column with hundreds of distinct values.",
      },
      {
        kind: "caveat",
        title: "One-hot is not free",
        text: "A categorical column with 500 distinct values becomes 500 columns, and each split then has 500 candidate questions to try. That is slow, and it dilutes the chance that any one of them wins. Two alternatives when that happens: group rare categories into a single other bucket, or use a target-based encoding that replaces the category with a statistic of the training labels for it. The second is more compact and much easier to leak information through, so it needs care with cross-validation.",
      },
      { kind: "h", text: "Continuous features" },
      {
        kind: "p",
        text: "A continuous feature has too many distinct values to branch on one at a time. Instead the tree tests a threshold: is the value below t, or not?",
      },
      {
        kind: "p",
        text: "Any threshold between two adjacent sorted values produces the same split, so the only candidates worth trying are the midpoints between consecutive distinct values. That reduces an infinite search to at most n minus one candidates per feature.",
      },
      {
        kind: "p",
        text: "Note the difference from a linear model. A logistic regression sees a continuous feature through one coefficient, so its effect is monotone and smooth. A tree sees it as a staircase: below 4.2 one thing, above it another. Several thresholds in sequence can approximate a curve, but the pieces are always flat.",
      },
    ],
    quiz: [
      {
        id: "q1",
        prompt: "Why not encode a category as the numbers 1, 2 and 3?",
        options: [
          { id: "a", text: "Because it implies an order and spacing between categories that does not exist.", correct: true, why: "The numbers carry arithmetic meaning the categories do not have." },
          { id: "b", text: "Because trees can only handle binary features.", correct: false, why: "They handle continuous features with thresholds." },
          { id: "c", text: "Because the values would need scaling first.", correct: false, why: "Trees do not need scaling, and scaling would not fix the false ordering." },
          { id: "d", text: "Because integers cause numerical errors.", correct: false, why: "Nothing goes wrong numerically; the meaning is wrong." },
        ],
      },
      {
        id: "q2",
        prompt: "A column has 6 categories. How many columns does one-hot encoding produce?",
        options: [
          { id: "a", text: "6", correct: true, why: "One column per category, each holding 1 for a match." },
          { id: "b", text: "1", correct: false, why: "That is the original column." },
          { id: "c", text: "3, since 3 bits encode 6 values.", correct: false, why: "Binary codes reintroduce false arithmetic; one-hot is one column per category." },
          { id: "d", text: "5, dropping one as a reference.", correct: false, why: "Dropping a reference is a linear-model convention, not needed for trees." },
        ],
      },
      {
        id: "q3",
        prompt: "For a continuous feature, which thresholds are worth testing?",
        options: [
          { id: "a", text: "The midpoints between consecutive sorted distinct values.", correct: true, why: "Any other threshold gives the same split as one of these." },
          { id: "b", text: "Every integer in the range.", correct: false, why: "Most of them produce splits identical to a neighbor's." },
          { id: "c", text: "Only the mean of the feature.", correct: false, why: "The mean is one arbitrary candidate." },
          { id: "d", text: "Only the minimum and maximum.", correct: false, why: "Those produce useless all-on-one-side splits." },
        ],
      },
      {
        id: "q4",
        prompt: "How does a tree represent a smooth relationship between a feature and the target?",
        options: [
          { id: "a", text: "As a staircase of flat segments, one per threshold range.", correct: true, why: "Every split is piecewise constant, so a curve is approximated by steps." },
          { id: "b", text: "As a straight line.", correct: false, why: "That is a linear model." },
          { id: "c", text: "As a single threshold.", correct: false, why: "One threshold gives two flat levels, not a curve." },
          { id: "d", text: "It cannot, so trees refuse continuous features.", correct: false, why: "They handle them, just as steps." },
        ],
      },
      {
        id: "q5",
        prompt: "What is a sensible response to a categorical column with 500 distinct values?",
        options: [
          { id: "a", text: "Group rare categories into an other bucket, or use a careful target-based encoding.", correct: true, why: "Both control the column explosion that one-hot would cause." },
          { id: "b", text: "One-hot it anyway and accept 500 columns.", correct: false, why: "It works but is slow and dilutes every split's chance." },
          { id: "c", text: "Encode it as integers 1 to 500.", correct: false, why: "That asserts a false ordering across categories." },
          { id: "d", text: "Drop the target column.", correct: false, why: "The target is what you are predicting." },
        ],
      },
    ],
    source: { label: "Watch the week on Coursera", url: C2 },
  },

  {
    id: "c2w4u5",
    title: "Trees that predict a number",
    kicker: "Course 2, Week 4, Unit 5",
    minutes: 5,
    summary: "Swap entropy for variance, swap the majority class for the average, and the same algorithm predicts a continuous value.",
    covers: [
      "Regression trees and how they differ from classification trees",
      "Variance reduction as the split criterion",
      "The leaf prediction being an average",
      "Where regression trees work and where they fail",
    ],
    blocks: [
      {
        kind: "lead",
        text: "Nothing about the structure changes. A regression tree asks the same questions; only the scoring and the leaf value are different.",
      },
      {
        kind: "analogy",
        text: "Estimating a used car's price by walking a checklist. Is it under five years old? Has it been in a crash? Each answer narrows you to a group of similar cars, and your estimate is the average price of that group.",
      },
      { kind: "h", text: "Two changes" },
      {
        kind: "list",
        items: [
          "The split score is the reduction in variance of the target, not the reduction in entropy of the class.",
          "A leaf predicts the mean of the training targets that reached it, not the majority class.",
        ],
      },
      {
        kind: "p",
        text: "Variance measures how spread out the target values in a group are. A split is good when the two children have much less spread than the parent did.",
      },
      {
        kind: "example",
        title: "Choosing between two splits by variance",
        steps: [
          "Parent holds four targets: 100, 200, 300 and 400. Mean 250, variance 12500.",
          "Split A puts 100 and 200 left (variance 2500) and 300 and 400 right (variance 2500). Weighted average 2500, so the reduction is 10000.",
          "Split B puts 100 and 400 left (variance 22500) and 200 and 300 right (variance 2500). Weighted average 12500, so the reduction is zero.",
          "The tree keeps A. Its leaves predict 150 and 350, which is close to the true values; B's leaves would both predict 250.",
        ],
        result: "The arithmetic is the same shape as information gain: measure the parent, measure the weighted children, subtract.",
      },
      {
        kind: "caveat",
        title: "Regression trees cannot extrapolate",
        text: "A leaf predicts the average of the training targets inside it, so no prediction can fall outside the range of the training labels. Feed a tree a house twice as expensive as anything it saw and it returns the most expensive leaf's average. This is not a bug that more data fixes; it is what the model is. For a target with real trend, a linear model or a hybrid that fits a line inside each leaf is the right tool.",
      },
      {
        kind: "p",
        text: "The weakness a single regression tree shares with a single classification tree is instability. That is exactly what the next unit addresses.",
      },
    ],
    quiz: [
      {
        id: "q1",
        prompt: "What replaces entropy as the split criterion in a regression tree?",
        options: [
          { id: "a", text: "Reduction in the variance of the target.", correct: true, why: "With a continuous target, spread replaces mixture as the thing to reduce." },
          { id: "b", text: "Accuracy.", correct: false, why: "Accuracy is a classification measure." },
          { id: "c", text: "The learning rate.", correct: false, why: "Trees have no learning rate." },
          { id: "d", text: "The number of features.", correct: false, why: "That is not a measure of split quality." },
        ],
      },
      {
        id: "q2",
        prompt: "What does a leaf of a regression tree predict?",
        options: [
          { id: "a", text: "The mean of the training targets that reached it.", correct: true, why: "The mean minimizes squared error within that leaf." },
          { id: "b", text: "The most common class.", correct: false, why: "There are no classes in a regression tree." },
          { id: "c", text: "The largest target in the leaf.", correct: false, why: "That would be biased upward and is not what minimizes squared error." },
          { id: "d", text: "A weighted sum of the features.", correct: false, why: "Trees have no weights." },
        ],
      },
      {
        id: "q3",
        prompt: "A tree is trained on prices from 100 to 400. What will it predict for an item whose true price is 900?",
        options: [
          { id: "a", text: "At most about 400, because leaves are averages of training targets.", correct: true, why: "The prediction cannot leave the range the leaves saw." },
          { id: "b", text: "About 900, by extrapolating the trend.", correct: false, why: "Trees do not extrapolate." },
          { id: "c", text: "Zero.", correct: false, why: "Nothing in the model produces a zero." },
          { id: "d", text: "It raises an error.", correct: false, why: "It returns a prediction, just a bounded one." },
        ],
      },
      {
        id: "q4",
        prompt: "A split gives children with weighted average variance 2500, and the parent's variance was 12500. What is the reduction?",
        options: [
          { id: "a", text: "10000", correct: true, why: "Subtract the children's weighted average from the parent's variance." },
          { id: "b", text: "2500", correct: false, why: "That is the children's remaining spread." },
          { id: "c", text: "15000", correct: false, why: "That adds instead of subtracting." },
          { id: "d", text: "5000", correct: false, why: "That is not the difference between the two numbers." },
        ],
      },
      {
        id: "q5",
        prompt: "When is a linear model a better choice than a regression tree?",
        options: [
          { id: "a", text: "When the target trends with the feature and predictions outside the training range matter.", correct: true, why: "A line extrapolates; a tree's flat leaves do not." },
          { id: "b", text: "When the features are categorical.", correct: false, why: "Trees handle categorical features well." },
          { id: "c", text: "When the data has step-like effects.", correct: false, why: "That is a case where trees fit more naturally." },
          { id: "d", text: "Never; trees dominate linear models.", correct: false, why: "Each has regimes where it wins." },
        ],
      },
    ],
    source: { label: "Watch the week on Coursera", url: C2 },
  },

  {
    id: "c2w4u6",
    title: "Many trees beat one",
    kicker: "Course 2, Week 4, Unit 6",
    minutes: 6,
    summary: "A single tree is unstable. Build a hundred of them on slightly different data and average, and the instability cancels out.",
    covers: [
      "Why a single tree is high variance",
      "Bagging: sampling with replacement",
      "Random feature selection at each split",
      "How a random forest predicts, and what it costs",
    ],
    blocks: [
      {
        kind: "lead",
        text: "Last week's diagnosis applies directly: a fully grown tree has low bias and high variance. Averaging many trees attacks the variance without giving up the bias.",
      },
      {
        kind: "analogy",
        text: "Asking a hundred people to guess the number of beans in a jar. Each guess is off in its own direction, and the average of the guesses is usually closer than any single one. The catch: the guesses must be somewhat independent, or averaging a hundred copies of the same guess changes nothing.",
      },
      { kind: "h", text: "Bagging" },
      {
        kind: "p",
        text: "Sample the training set with replacement to make a new set of the same size, and grow one tree on it. Some examples appear several times, others not at all. Repeat for a few hundred trees.",
      },
      {
        kind: "p",
        text: "Each tree now sees a slightly different world and makes slightly different mistakes. Averaging their votes is the ensemble.",
      },
      {
        kind: "p",
        text: "Bagging alone is not enough, because if one feature is a very strong predictor, nearly every tree picks it at the root, and the trees stay correlated. The fix is one extra rule.",
      },
      { kind: "h", text: "Random feature selection" },
      {
        kind: "p",
        text: "At every split, consider only a random subset of the features, typically the square root of the total for classification, and pick the best split within that subset.",
      },
      {
        kind: "p",
        text: "A strong feature now gets skipped in some trees, which forces variety. That decorrelation is what makes the averaging pay off. Together, the two tricks give the random forest.",
      },
      {
        kind: "steps",
        items: [
          { label: "Repeat", text: "For B trees, typically 100 or more, draw a bootstrap sample of the training data." },
          { label: "Grow", text: "Grow each tree deep, choosing the best split among a random subset of features at every node." },
          { label: "Predict", text: "Classification: take the majority vote across trees. Regression: average their outputs." },
        ],
      },
      {
        kind: "caveat",
        title: "What the ensemble gives up",
        text: "A single tree can be read and explained: you can print the questions and follow them. A forest of a hundred trees cannot be read that way, so a decision that matters to a person needs a separate explanation method, or a deliberately small tree as a companion model. A forest also does not fix extrapolation, and it costs B times the training time and prediction time of one tree. The gain is accuracy and stability, not interpretability or speed.",
      },
      {
        kind: "p",
        text: "This closes the supervised half of the specialization. Everything ahead is about data with no labels at all.",
      },
    ],
    quiz: [
      {
        id: "q1",
        prompt: "What problem does a random forest mainly solve?",
        options: [
          { id: "a", text: "The high variance and instability of a single tree.", correct: true, why: "Averaging many decorrelated trees cancels much of the variance." },
          { id: "b", text: "The inability of trees to handle categorical features.", correct: false, why: "Trees already handle those." },
          { id: "c", text: "The need for feature scaling.", correct: false, why: "Trees never needed scaling." },
          { id: "d", text: "The cost of collecting labels.", correct: false, why: "That is a data problem, not a model one." },
        ],
      },
      {
        id: "q2",
        prompt: "What does sampling with replacement mean here?",
        options: [
          { id: "a", text: "Each tree gets a random sample of the same size as the training set, drawn with repeats allowed.", correct: true, why: "Some rows appear several times in a sample, others not at all." },
          { id: "b", text: "Each tree gets a disjoint slice of the data.", correct: false, why: "That is a different scheme and reduces the data per tree." },
          { id: "c", text: "Each tree gets the same data.", correct: false, why: "Then the trees would be identical." },
          { id: "d", text: "Rows are duplicated to balance the classes.", correct: false, why: "That is resampling for imbalance, a separate technique." },
        ],
      },
      {
        id: "q3",
        prompt: "Why is a random subset of features considered at each split?",
        options: [
          { id: "a", text: "To stop one strong feature from dominating every tree and keep the trees decorrelated.", correct: true, why: "Correlated trees average to almost the same prediction, so the variance gain is lost." },
          { id: "b", text: "To speed up training only.", correct: false, why: "It does speed things up, but the accuracy gain comes from decorrelation." },
          { id: "c", text: "To avoid overfitting the test set.", correct: false, why: "The test set is never used in training." },
          { id: "d", text: "Because trees can only use a few features.", correct: false, why: "A single tree can use all of them." },
        ],
      },
      {
        id: "q4",
        prompt: "How does a random forest make a classification prediction?",
        options: [
          { id: "a", text: "Majority vote across the trees.", correct: true, why: "Each tree votes and the most common class wins; for regression the outputs are averaged." },
          { id: "b", text: "It uses the largest tree.", correct: false, why: "Tree size is not a criterion." },
          { id: "c", text: "It uses the first tree built.", correct: false, why: "One tree would defeat the purpose." },
          { id: "d", text: "It refits a single tree on all the data.", correct: false, why: "That discards the ensemble." },
        ],
      },
      {
        id: "q5",
        prompt: "What does a random forest give up compared with a single tree?",
        options: [
          { id: "a", text: "Direct interpretability, plus it is slower to train and predict.", correct: true, why: "A hundred trees cannot be read as a set of questions, and each prediction costs all of them." },
          { id: "b", text: "Accuracy.", correct: false, why: "Accuracy usually improves." },
          { id: "c", text: "The ability to handle continuous features.", correct: false, why: "The base trees still handle them." },
          { id: "d", text: "The ability to predict probabilities.", correct: false, why: "Vote fractions give a usable probability estimate." },
        ],
      },
    ],
    source: { label: "Watch the week on Coursera", url: C2 },
  },
];

export const week7: Unit[] = [...week7Base, ...week7bExtra];
