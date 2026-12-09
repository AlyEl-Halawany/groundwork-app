import type { Unit } from "../types";

const C2 = "https://www.coursera.org/learn/advanced-learning-algorithms";

export const week6: Unit[] = [
  {
    id: "c2w3u1",
    title: "Why training error lies",
    kicker: "Course 2, Week 3, Unit 1",
    minutes: 5,
    summary: "The number you get while fitting is not a measurement of anything. Evaluation needs data the model was not allowed to learn from.",
    covers: [
      "The optimism of training error",
      "Holding data out",
      "What a gap means and does not mean",
      "Why the split is decided before training",
    ],
    blocks: [
      {
        kind: "lead",
        text: "Every number produced during training is measured on data the model was fitted to. That makes it a record of effort, not a measurement of quality.",
      },
      {
        kind: "analogy",
        text: "Marking your own homework with the answer sheet open. You will score well, and the score tells you nothing about the exam. Holding data back is closing the answer sheet.",
      },
      {
        kind: "p",
        text: "The fix is simple to state: keep a portion of the data out of training entirely, and measure there.",
      },
      {
        kind: "p",
        text: "That portion is the test set, or more generally held-out data. The model never sees its labels during fitting, so its performance there is evidence about new examples.",
      },
      { kind: "h", text: "How big should the split be" },
      {
        kind: "p",
        text: "There is no universal number. A common starting point is 80 percent training and 20 percent test, adjusted by how much data you have and how noisy the labels are.",
      },
      {
        kind: "p",
        text: "With very little data, holding out a fifth can leave too few examples to learn from, and the honest answer is that you need more data rather than a cleverer split.",
      },
      {
        kind: "p",
        text: "With a lot of data, even 1 percent held out can be a large and reliable test set.",
      },
      {
        kind: "caveat",
        title: "Leakage is the failure that survives a split",
        text: "A split only protects you if the held-out rows are genuinely unseen. If the same patient appears in both halves, or a feature was computed using future information, the test score is inflated and the split is decorative. This is the single most common way an evaluation lies, and it is invisible in the numbers. Check that entities, not just rows, are separated, and that every feature could have been known at prediction time.",
      },
      {
        kind: "p",
        text: "One more discipline worth adopting immediately: decide the split before you look at any result. A split chosen after seeing which examples the model fails on is not held out in any meaningful sense.",
      },
    ],
    quiz: [
      {
        id: "q1",
        prompt: "Why is the error measured during training optimistic?",
        options: [
          { id: "a", text: "Because it is measured on the same data the model was fitted to.", correct: true, why: "Fitting minimizes error on that data, so measuring there flatters the model." },
          { id: "b", text: "Because the loss function is wrong.", correct: false, why: "The loss can be perfectly correct and the estimate still be optimistic." },
          { id: "c", text: "Because gradient descent is approximate.", correct: false, why: "Convergence quality is a separate issue." },
          { id: "d", text: "Because the data is unscaled.", correct: false, why: "Scaling affects optimization speed, not the honesty of the estimate." },
        ],
      },
      {
        id: "q2",
        prompt: "What does holding out a test set accomplish?",
        options: [
          { id: "a", text: "It measures performance on examples the model could not memorize.", correct: true, why: "That is the only place where performance says something about new data." },
          { id: "b", text: "It makes training faster.", correct: false, why: "It reduces the training data, so it usually makes training slightly worse." },
          { id: "c", text: "It guarantees the model generalizes.", correct: false, why: "It measures generalization; it does not create it." },
          { id: "d", text: "It removes the need for a cost function.", correct: false, why: "Training still needs a cost." },
        ],
      },
      {
        id: "q3",
        prompt: "The same patient appears in both the training and test sets. What is the consequence?",
        options: [
          { id: "a", text: "The test score is inflated, because the model has effectively seen that patient.", correct: true, why: "This is leakage. Rows are separated but the entity is not." },
          { id: "b", text: "Nothing, since the rows are different.", correct: false, why: "Different rows from the same patient still leak information." },
          { id: "c", text: "Training becomes unstable.", correct: false, why: "Training runs fine; the measurement is the problem." },
          { id: "d", text: "The labels become invalid.", correct: false, why: "The labels are fine; the split is not." },
        ],
      },
      {
        id: "q4",
        prompt: "You have a small dataset. What is the honest response to an 80/20 split leaving too few training examples?",
        options: [
          { id: "a", text: "Collect more data, or accept a smaller test set with wider uncertainty.", correct: true, why: "Both are honest. Pretending a tiny test set is precise is not." },
          { id: "b", text: "Evaluate on the training set instead.", correct: false, why: "That is the failure this unit is about." },
          { id: "c", text: "Use a bigger model.", correct: false, why: "Capacity does not substitute for data." },
          { id: "d", text: "Skip evaluation and ship it.", correct: false, why: "Then you have no evidence at all." },
        ],
      },
      {
        id: "q5",
        prompt: "Why should the split be fixed before training?",
        options: [
          { id: "a", text: "Because choosing it after seeing failures turns the test set into part of training.", correct: true, why: "Selection based on test performance leaks information into the model." },
          { id: "b", text: "Because the library requires it.", correct: false, why: "It is a discipline, not a technical constraint." },
          { id: "c", text: "Because shuffling is expensive.", correct: false, why: "Cost is not the reason." },
          { id: "d", text: "Because labels change over time.", correct: false, why: "Label drift is a separate concern." },
        ],
      },
    ],
    source: { label: "Watch the week on Coursera", url: C2 },
  },

  {
    id: "c2w3u2",
    title: "Train, validation, test",
    kicker: "Course 2, Week 3, Unit 2",
    minutes: 5,
    summary: "One held-out set is not enough once you start making choices. Three splits, three jobs, one honest number at the end.",
    covers: [
      "Why a test set is not enough for model selection",
      "The three splits and their jobs",
      "Cross-validation in one paragraph",
      "The rule about looking once",
    ],
    blocks: [
      {
        kind: "lead",
        text: "A single held-out set works until you start comparing models with it. The moment you choose the best of ten models by test score, that score stops being an estimate of anything.",
      },
      {
        kind: "analogy",
        text: "Ten students take a practice exam and you pick the one who scored highest, then report that score as the class average. The number you reported was the maximum of ten tries, not an estimate of ability.",
      },
      { kind: "h", text: "Three splits, three jobs" },
      {
        kind: "table",
        head: ["Split", "Used for", "Touched how often"],
        rows: [
          ["Training", "fitting the weights", "every iteration"],
          ["Validation", "choosing architecture, lambda, epochs", "as often as you like"],
          ["Test", "the final report", "once"],
        ],
      },
      {
        kind: "p",
        text: "The validation set, also called the development set, is the one you are allowed to look at repeatedly. Choosing among ten models against it is exactly its job.",
      },
      {
        kind: "p",
        text: "The test set exists for one number, reported once, at the end. Its value comes entirely from not having influenced any decision.",
      },
      {
        kind: "p",
        text: "A typical split with plenty of data is 60 percent training, 20 percent validation, 20 percent test. The proportions are less important than the discipline.",
      },
      { kind: "h", text: "When data is scarce" },
      {
        kind: "p",
        text: "Cross-validation splits the data into k folds, trains k times with a different fold held out each time, and averages the results. It gives a more reliable estimate from less data, at k times the compute.",
      },
      {
        kind: "p",
        text: "It is the standard answer when the dataset is small, and it does not remove the need for a final untouched test set.",
      },
      {
        kind: "caveat",
        title: "The test set is a one-shot measurement",
        text: "Every time you look at test performance and then change something, the test set is no longer untouched, and the reported number becomes optimistic. With a single test set the discipline is strict: report it once. If you must compare many candidates after the fact, the honest approach is a fresh held-out set, which usually means collecting more data. This is the reason the validation set exists, and why it is worth the extra bookkeeping.",
      },
      {
        kind: "p",
        text: "None of this changes the model. It changes whether you can believe the number you write down.",
      },
    ],
    quiz: [
      {
        id: "q1",
        prompt: "What is the validation set used for?",
        options: [
          { id: "a", text: "Choosing between models and settings.", correct: true, why: "It is the split you are allowed to look at repeatedly while making decisions." },
          { id: "b", text: "Fitting the weights.", correct: false, why: "Weights are fitted on the training set." },
          { id: "c", text: "The final reported score.", correct: false, why: "That is the test set's single job." },
          { id: "d", text: "Storing the labels for training.", correct: false, why: "Labels belong to whichever split they are in." },
        ],
      },
      {
        id: "q2",
        prompt: "You compare ten models on the test set and report the best score. What is wrong?",
        options: [
          { id: "a", text: "The reported score is the best of ten tries, so it is optimistic.", correct: true, why: "Selecting on the test set leaks it into the choice, which is what the validation set is for." },
          { id: "b", text: "Nothing, if all ten were trained the same way.", correct: false, why: "The selection itself is the leak." },
          { id: "c", text: "The test set should have been larger.", correct: false, why: "Size helps, but it does not fix the selection problem." },
          { id: "d", text: "Ten models is too many to train.", correct: false, why: "Compute is not the issue." },
        ],
      },
      {
        id: "q3",
        prompt: "What does k-fold cross-validation do?",
        options: [
          { id: "a", text: "Trains k times, each with a different fold held out, and averages the results.", correct: true, why: "It gets more out of limited data at the cost of k times the compute." },
          { id: "b", text: "Trains once and tests k times.", correct: false, why: "It retrains for each fold." },
          { id: "c", text: "Splits the features into k groups.", correct: false, why: "It splits the examples, not the features." },
          { id: "d", text: "Removes the need for a test set.", correct: false, why: "A final untouched set is still needed." },
        ],
      },
      {
        id: "q4",
        prompt: "Why is the test set reported only once?",
        options: [
          { id: "a", text: "Because each look followed by a change makes the number less honest.", correct: true, why: "Repeated use turns the test set into a validation set with extra steps." },
          { id: "b", text: "Because it is expensive to compute.", correct: false, why: "Cost is trivial compared with the leakage problem." },
          { id: "c", text: "Because the labels are deleted after one use.", correct: false, why: "Nothing is deleted; the discipline is voluntary." },
          { id: "d", text: "Because the test set is smaller than the others.", correct: false, why: "Size is not the reason." },
        ],
      },
      {
        id: "q5",
        prompt: "With a very small dataset, what does cross-validation buy you?",
        options: [
          { id: "a", text: "A more reliable estimate, since every example gets a turn being held out.", correct: true, why: "Averaging over folds reduces the variance of the estimate." },
          { id: "b", text: "A guarantee of generalization.", correct: false, why: "It improves the estimate, not the model." },
          { id: "c", text: "Faster training.", correct: false, why: "It costs k times the training." },
          { id: "d", text: "More data.", correct: false, why: "It reuses the same data more cleverly." },
        ],
      },
    ],
    source: { label: "Watch the week on Coursera", url: C2 },
  },
];
