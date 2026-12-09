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

  {
    id: "c2w3u3",
    title: "Bias and variance, read off two numbers",
    kicker: "Course 2, Week 3, Unit 3",
    minutes: 6,
    summary: "Training error and validation error together tell you which of two opposite problems you have, and which fixes can work.",
    covers: [
      "High bias and high variance",
      "Reading the pair of numbers",
      "Which remedies apply to which",
      "Why the wrong fix makes things worse",
    ],
    blocks: [
      {
        kind: "lead",
        text: "Two numbers are enough to diagnose most models: the error on the training set, and the error on the validation set. What matters is their size and their gap.",
      },
      {
        kind: "analogy",
        text: "A student who scores badly on practice papers and badly on the real one has not learned the material. A student who aces the practice papers and fails the real one has learned the practice papers. Same low exam score, opposite causes.",
      },
      { kind: "h", text: "The four cases" },
      {
        kind: "table",
        head: ["Training error", "Validation error", "Diagnosis"],
        rows: [
          ["high", "high, close to training", "high bias, underfitting"],
          ["low", "much higher", "high variance, overfitting"],
          ["high", "much higher still", "both, usually fix bias first"],
          ["low", "low", "working, keep going"],
        ],
      },
      {
        kind: "p",
        text: "High bias means the model is too simple to follow the pattern. It misses on the data it was trained on, so no amount of extra data will help.",
      },
      {
        kind: "p",
        text: "High variance means the model is flexible enough to fit the noise. It does well on training data and poorly on anything else, and the gap between the two is the evidence.",
      },
      {
        kind: "figure",
        fig: "under-over",
        caption:
          "The same three models as before, now with a name for each failure. The left is high bias, the right is high variance, and only the middle one is a model you would ship.",
      },
      { kind: "h", text: "Matching the fix to the diagnosis" },
      {
        kind: "list",
        items: [
          "High bias: a larger network, more layers, more informative features. The model needs more capacity.",
          "High variance: more training data, stronger regularization, fewer features, a smaller network.",
          "Both: fix the bias first. A model that cannot fit the training data will not be rescued by regularizing it.",
        ],
      },
      {
        kind: "example",
        title: "One model, three experiments",
        steps: [
          "Training error 0.30, validation error 0.32. Both high and close: high bias. Adding data will not help, because the model already cannot fit what it has.",
          "Training error 0.02, validation error 0.28. A large gap: high variance. More data or more regularization is the right direction.",
          "Add data to the first model and both numbers stay near 0.30, which confirms the diagnosis after the fact.",
        ],
        result: "The pair of numbers predicts which experiments are worth running, which is what saves the weeks that would otherwise be spent on the wrong fix.",
      },
      {
        kind: "caveat",
        title: "This diagnosis assumes a reasonable baseline",
        text: "Calling an error high only means something relative to what is achievable. If human performance on the task is 0.25 error, then 0.30 training error is close to the ceiling and the model is not badly biased at all. Establishing a baseline, from a person or from a simple model, has to come before any of these judgments, which is why it is the next unit.",
      },
    ],
    quiz: [
      {
        id: "q1",
        prompt: "Training error 0.31, validation error 0.33. What is the diagnosis?",
        options: [
          { id: "a", text: "High bias: the model is too simple for the pattern.", correct: true, why: "Both errors are high and close together, which means it cannot even fit the training data." },
          { id: "b", text: "High variance.", correct: false, why: "Variance shows as a large gap, not a small one." },
          { id: "c", text: "The split is wrong.", correct: false, why: "A bad split usually shows as a suspiciously good score, not two high ones." },
          { id: "d", text: "The learning rate is too small.", correct: false, why: "That would leave the training error high for a different reason, and is worth checking, but the pattern here is a capacity problem." },
        ],
      },
      {
        id: "q2",
        prompt: "Training error 0.02, validation error 0.27. What is the diagnosis?",
        options: [
          { id: "a", text: "High variance: the model fits the training set and not new data.", correct: true, why: "The gap is the signature of overfitting." },
          { id: "b", text: "High bias.", correct: false, why: "Bias would keep the training error high." },
          { id: "c", text: "The model has too few parameters.", correct: false, why: "Too few parameters causes the opposite pattern." },
          { id: "d", text: "The labels are wrong.", correct: false, why: "The training fit is excellent, so the labels are usable." },
        ],
      },
      {
        id: "q3",
        prompt: "A model has high bias. Which change is appropriate?",
        options: [
          { id: "a", text: "Make the network larger, or add better features.", correct: true, why: "Bias calls for more capacity or better inputs." },
          { id: "b", text: "Collect more data.", correct: false, why: "More data does not help a model that cannot fit what it already has." },
          { id: "c", text: "Increase lambda.", correct: false, why: "That reduces flexibility further." },
          { id: "d", text: "Remove features.", correct: false, why: "That also reduces capacity." },
        ],
      },
      {
        id: "q4",
        prompt: "A model has high variance. Which change is appropriate?",
        options: [
          { id: "a", text: "More training data, or stronger regularization.", correct: true, why: "Both reduce the ability to fit noise." },
          { id: "b", text: "A larger network.", correct: false, why: "That increases the variance." },
          { id: "c", text: "More polynomial features.", correct: false, why: "That also increases flexibility." },
          { id: "d", text: "Train for more epochs.", correct: false, why: "That fits the training set more closely." },
        ],
      },
      {
        id: "q5",
        prompt: "Both errors are high and there is a large gap. What is the sensible order of work?",
        options: [
          { id: "a", text: "Fix the bias first with more capacity, then attack the variance.", correct: true, why: "A model that cannot fit the training data will not be improved by regularizing it." },
          { id: "b", text: "Regularize immediately, since variance is present.", correct: false, why: "Regularizing a model that already underfits makes it worse." },
          { id: "c", text: "Collect data only.", correct: false, why: "Data addresses the variance side and leaves the bias." },
          { id: "d", text: "Change the metric.", correct: false, why: "That changes the report, not the model." },
        ],
      },
    ],
    source: { label: "Watch the week on Coursera", url: C2 },
  },

  {
    id: "c2w3u4",
    title: "Regularization, and the tradeoff it moves",
    kicker: "Course 2, Week 3, Unit 4",
    minutes: 5,
    summary: "The penalty from course 1, now as one dial between two failures, plus the neural network version of the same idea.",
    covers: [
      "How lambda moves bias and variance",
      "Regularization in a network",
      "Why a large regularized network is often the best default",
      "Reading the validation curve over lambda",
    ],
    blocks: [
      {
        kind: "lead",
        text: "Regularization is the dial between the two failures. Turn it up and the model gets simpler; turn it down and it gets more flexible.",
      },
      {
        kind: "analogy",
        text: "A handbrake on a hill. Too little and the car rolls (variance). Too much and it will not move at all (bias). The setting you want is the one where it descends under control.",
      },
      {
        kind: "p",
        text: "In a network the penalty is the same as in course 1: add lambda over 2m times the sum of squared weights to the cost. Large weights cost more, so the fit has to justify them.",
      },
      {
        kind: "p",
        text: "Lambda zero gives the most flexible model and the highest variance. Lambda very large drives the weights toward zero and produces high bias.",
      },
      {
        kind: "p",
        text: "The value in between is found on the validation set, by training several models and comparing validation error.",
      },
      {
        kind: "figure",
        fig: "scaling",
        caption:
          "The same picture as feature scaling, and for the same reason: the shape of the cost surface decides how hard the optimizer has to work. Regularization changes the surface deliberately.",
      },
      { kind: "h", text: "The network version" },
      {
        kind: "p",
        text: "There are three levers for variance in a neural network: more data, stronger regularization, and a smaller network. Of the three, the first two are usually better than the third.",
      },
      {
        kind: "p",
        text: "A large network with strong regularization often beats a small network outright, because the large one can represent the pattern and the regularization stops it memorizing noise. Shrinking the network removes both.",
      },
      {
        kind: "p",
        text: "Two other techniques appear in practice and behave like regularization: dropout, which randomly disables units during training, and early stopping, which halts when validation error stops improving.",
      },
      {
        kind: "caveat",
        title: "Regularization strength is not transferable",
        text: "A lambda that works for one dataset, feature set and architecture tells you nothing about another. It has to be searched each time, on validation data, because it depends on the scale of the weights and the amount of data. Copying a value from a tutorial is the most common way to end up with a model that underfits and looks inexplicably stuck.",
      },
      {
        kind: "p",
        text: "One practical note: with a validation curve over lambda, look for the shape, not a single point. If validation error is flat across a wide range, the exact value does not matter much and you can stop searching.",
      },
    ],
    quiz: [
      {
        id: "q1",
        prompt: "What happens to bias and variance as lambda increases?",
        options: [
          { id: "a", text: "Bias rises and variance falls.", correct: true, why: "Stronger regularization simplifies the model, which fits the training data less closely but varies less with it." },
          { id: "b", text: "Both rise.", correct: false, why: "Variance falls as the model becomes more constrained." },
          { id: "c", text: "Both fall.", correct: false, why: "The fit gets worse on training data, so bias rises." },
          { id: "d", text: "Neither changes.", correct: false, why: "Lambda is the dial that moves both." },
        ],
      },
      {
        id: "q2",
        prompt: "How is lambda chosen?",
        options: [
          { id: "a", text: "By training with several values and comparing validation error.", correct: true, why: "Training error always prefers the smallest lambda, so validation is the only honest judge." },
          { id: "b", text: "By taking the value that minimizes training error.", correct: false, why: "That points at lambda zero." },
          { id: "c", text: "By a formula from the dataset size.", correct: false, why: "There is no such closed form in general use." },
          { id: "d", text: "By using whatever the tutorial used.", correct: false, why: "It depends on the data, features and architecture." },
        ],
      },
      {
        id: "q3",
        prompt: "Why can a large network with strong regularization beat a small network?",
        options: [
          { id: "a", text: "Because it can represent the pattern while the penalty stops it memorizing noise.", correct: true, why: "Capacity plus constraint is a better combination than less capacity." },
          { id: "b", text: "Because large networks always generalize better.", correct: false, why: "Without regularization they usually overfit." },
          { id: "c", text: "Because regularization removes parameters.", correct: false, why: "It shrinks weights; the parameters remain." },
          { id: "d", text: "Because smaller networks cannot be trained.", correct: false, why: "They train fine; they just have less capacity." },
        ],
      },
      {
        id: "q4",
        prompt: "What does early stopping do?",
        options: [
          { id: "a", text: "Stops training when validation error stops improving.", correct: true, why: "It uses held-out data to decide when more training stops helping." },
          { id: "b", text: "Stops when the training loss reaches zero.", correct: false, why: "That is exactly the point at which overfitting has usually happened." },
          { id: "c", text: "Stops after a fixed number of epochs.", correct: false, why: "A fixed count is not a stopping rule based on evidence." },
          { id: "d", text: "Stops gradient descent when the gradient is large.", correct: false, why: "A large gradient means training is still making progress." },
        ],
      },
      {
        id: "q5",
        prompt: "Validation error is flat across a wide range of lambda. What does that mean practically?",
        options: [
          { id: "a", text: "The exact value matters little, so stop searching and move on.", correct: true, why: "A flat region means the choice is not sensitive, which frees attention for something that matters more." },
          { id: "b", text: "The model is broken.", correct: false, why: "Insensitivity is common and harmless." },
          { id: "c", text: "Lambda should be set to zero.", correct: false, why: "Nothing about the flat region points at zero." },
          { id: "d", text: "The validation set is too small to be useful.", correct: false, why: "A flat curve is information, not noise." },
        ],
      },
    ],
    source: { label: "Watch the week on Coursera", url: C2 },
  },

  {
    id: "c2w3u5",
    title: "Baselines and learning curves",
    kicker: "Course 2, Week 3, Unit 5",
    minutes: 6,
    summary: "An error rate means nothing without a reference, and a curve against dataset size says whether more data is worth collecting.",
    covers: [
      "Why a baseline comes first",
      "Human level performance as a reference",
      "Learning curves for high bias and high variance",
      "Deciding whether more data would help",
    ],
    blocks: [
      {
        kind: "lead",
        text: "Ten percent error is excellent or terrible, depending on what is achievable. A baseline turns an error rate into a judgment.",
      },
      {
        kind: "analogy",
        text: "A runner's time means nothing without a course record. On one course a time is a triumph and on another it is a stroll. The baseline is the record.",
      },
      {
        kind: "p",
        text: "The baseline is the error you would accept as evidence that the task is essentially solved. It is often human level performance on the same task.",
      },
      {
        kind: "p",
        text: "If people reach 10 percent error on the same data, then a model at 11 percent has very little bias left and the remaining problem is variance. The same model at 20 percent has a bias problem.",
      },
      { kind: "h", text: "The learning curve" },
      {
        kind: "p",
        text: "A learning curve plots training error and validation error against the number of training examples used.",
      },
      {
        kind: "p",
        text: "With very few examples, training error is low because the model can fit almost anything, and validation error is high. As examples are added, training error rises a little and validation error falls.",
      },
      {
        kind: "list",
        items: [
          "High bias: the two curves meet quickly at a high error. More data will not help, because they have already converged.",
          "High variance: a wide gap that is still closing. More data will help, and the curve shows how much.",
        ],
      },
      {
        kind: "example",
        title: "Two curves, two decisions",
        steps: [
          "Curve one: training 0.30, validation 0.31, and both flat from 5,000 examples onward. Adding data is wasted effort; the model needs more capacity.",
          "Curve two: training 0.05, validation 0.22, with the gap still narrowing at 5,000 examples. Collecting more data is the right investment.",
          "In both cases the answer came from the shape of the curve, not from a single number.",
        ],
        result: "That is the practical value of the plot: it answers the question of whether to spend money on data or on model capacity, before you spend it.",
      },
      {
        kind: "caveat",
        title: "Curves are estimates, and they can lie",
        text: "A learning curve is built from a limited sample, so its right-hand end is noisy, and extrapolating the trend past the data you have is a guess. It also assumes the new data resembles the old. If the extra examples come from a different period or a different population, the curve will not extend as drawn. Treat the shape as guidance for where to invest effort, not as a prediction with a decimal point.",
      },
    ],
    quiz: [
      {
        id: "q1",
        prompt: "Why does an error rate need a baseline?",
        options: [
          { id: "a", text: "Because whether an error is high depends on what is achievable on that task.", correct: true, why: "Ten percent can be near the ceiling or far from it, depending on the problem." },
          { id: "b", text: "Because error rates are always relative to the training set.", correct: false, why: "Held-out error is absolute; it is the judgment of high or low that is relative." },
          { id: "c", text: "Because baselines improve the model.", correct: false, why: "A baseline is a reference point, not a training technique." },
          { id: "d", text: "Because the cost function needs a constant.", correct: false, why: "The cost does not use the baseline." },
        ],
      },
      {
        id: "q2",
        prompt: "Human error on a task is 10 percent and your model reaches 11 percent. What follows?",
        options: [
          { id: "a", text: "There is little bias left; further gains would come from reducing variance.", correct: true, why: "The model is close to the achievable floor, so capacity is no longer the bottleneck." },
          { id: "b", text: "The model is badly biased.", correct: false, why: "Bias would show as a large gap above the baseline." },
          { id: "c", text: "The model has memorized the data.", correct: false, why: "Memorizing would show as a large gap between training and validation error." },
          { id: "d", text: "The baseline is wrong.", correct: false, why: "Nothing here suggests that." },
        ],
      },
      {
        id: "q3",
        prompt: "Training and validation curves meet quickly at a high error. What does that mean?",
        options: [
          { id: "a", text: "High bias, and more data will not help.", correct: true, why: "The curves have converged, so additional examples move neither." },
          { id: "b", text: "High variance, so collect more data.", correct: false, why: "Variance shows as a persistent gap." },
          { id: "c", text: "The model is working well.", correct: false, why: "The shared level is high." },
          { id: "d", text: "The learning rate is too large.", correct: false, why: "The curves would not converge; they would diverge." },
        ],
      },
      {
        id: "q4",
        prompt: "Training error 0.05, validation error 0.22, and the gap is still narrowing as data grows. What is the right investment?",
        options: [
          { id: "a", text: "More training data.", correct: true, why: "A gap that is still closing is the signature of variance that more data can reduce." },
          { id: "b", text: "A larger network.", correct: false, why: "That would widen the gap." },
          { id: "c", text: "More epochs.", correct: false, why: "That fits the training set more closely." },
          { id: "d", text: "Fewer features.", correct: false, why: "That may help, but the curve is pointing at data as the highest-value move." },
        ],
      },
      {
        id: "q5",
        prompt: "What is a real limitation of extrapolating a learning curve?",
        options: [
          { id: "a", text: "New data may come from a different period or population, so the curve may not extend as drawn.", correct: true, why: "The curve assumes the added examples resemble the existing ones." },
          { id: "b", text: "Curves cannot be plotted for neural networks.", correct: false, why: "They can, for any model." },
          { id: "c", text: "They require the test set.", correct: false, why: "They are built from training and validation data." },
          { id: "d", text: "They only work for regression.", correct: false, why: "They apply to classification too." },
        ],
      },
    ],
    source: { label: "Watch the week on Coursera", url: C2 },
  },

  {
    id: "c2w3u6",
    title: "Error analysis, transfer learning and fairness",
    kicker: "Course 2, Week 3, Unit 6",
    minutes: 6,
    summary: "Read the mistakes yourself, borrow a model trained on a bigger problem, and check who the data leaves out.",
    covers: [
      "Manual error analysis on a small sample",
      "Using it to choose the next feature",
      "Transfer learning in four steps",
      "Skewed data and fairness",
    ],
    blocks: [
      {
        kind: "lead",
        text: "Aggregate error tells you how often the model is wrong. Reading the mistakes tells you why, and that is what decides the next move.",
      },
      {
        kind: "analogy",
        text: "A restaurant with a 20 percent complaint rate has a number, not a diagnosis. Reading twenty complaint cards tells you it is the waiting time, not the food. Twenty is enough to see the pattern.",
      },
      { kind: "h", text: "Error analysis, in practice" },
      {
        kind: "steps",
        items: [
          { label: "Sample", text: "Take about a hundred misclassified validation examples. A hundred is enough to see patterns and small enough to read." },
          { label: "Group", text: "Sort them into categories by what went wrong: blurry images, background noise, a class that looks like another." },
          { label: "Count", text: "The largest groups are the ones worth attacking, and the counts say how much a fix could buy." },
          { label: "Act", text: "Often the answer is a new feature or more data of a specific kind, not a bigger model." },
        ],
      },
      {
        kind: "p",
        text: "This is also the moment to check for mislabeled data. A handful of wrong labels in the sample can explain a surprising share of the error.",
      },
      { kind: "h", text: "Transfer learning" },
      {
        kind: "p",
        text: "When a related task has a large dataset, its trained network is a better starting point than random weights.",
      },
      {
        kind: "p",
        text: "The recipe: take the pretrained network, keep its layers, replace the output layer with one sized for your classes, and train. Often you freeze the early layers and train only the new output.",
      },
      {
        kind: "p",
        text: "It works because early layers learn general features, such as edges, that are useful on almost any image task. It needs far less data than training from scratch.",
      },
      {
        kind: "caveat",
        title: "Accuracy does not settle fairness",
        text: "A model can be accurate overall and much worse on a subgroup, especially when that subgroup is rare in the training data. Checking overall accuracy is not a fairness check. You have to measure performance per group, look at who is represented in the data, and ask what the model is being used to decide. A hiring or medical model with excellent average accuracy can still cause concentrated harm, and no amount of tuning removes a bias that is present in the labels themselves.",
      },
      {
        kind: "p",
        text: "That closes the evaluation week. None of it made a model more accurate. All of it decides whether you know what you have.",
      },
    ],
    quiz: [
      {
        id: "q1",
        prompt: "What is the point of manually reading about a hundred misclassified examples?",
        options: [
          { id: "a", text: "To find the pattern behind the errors and decide what to fix next.", correct: true, why: "The counts per category say which fix would buy the most." },
          { id: "b", text: "To relabel them and train again.", correct: false, why: "Relabeling everything is expensive and is not the main purpose." },
          { id: "c", text: "To compute the accuracy precisely.", correct: false, why: "Accuracy is already computed from the full validation set." },
          { id: "d", text: "To reduce the size of the test set.", correct: false, why: "Nothing about the split changes." },
        ],
      },
      {
        id: "q2",
        prompt: "What is the first step of transfer learning?",
        options: [
          { id: "a", text: "Start from a network already trained on a related, larger task.", correct: true, why: "The pretrained weights are the point; early layers carry general features." },
          { id: "b", text: "Train from random weights on your small dataset.", correct: false, why: "That is the approach transfer learning is meant to replace." },
          { id: "c", text: "Delete the hidden layers.", correct: false, why: "The hidden layers are what you keep." },
          { id: "d", text: "Collect a new dataset of the same size.", correct: false, why: "The technique exists precisely because you cannot." },
        ],
      },
      {
        id: "q3",
        prompt: "Why does transfer learning work with a small dataset?",
        options: [
          { id: "a", text: "Because early layers learn general features that are useful for many tasks.", correct: true, why: "Edges and textures transfer; only the last layers need your specific labels." },
          { id: "b", text: "Because it increases the number of parameters.", correct: false, why: "Parameter count is not the mechanism." },
          { id: "c", text: "Because it removes the need for validation.", correct: false, why: "Evaluation is still required." },
          { id: "d", text: "Because it trains faster in wall clock time only.", correct: false, why: "Speed is a bonus, not the reason it works." },
        ],
      },
      {
        id: "q4",
        prompt: "A model has 95 percent overall accuracy. Does that settle whether it is fair?",
        options: [
          { id: "a", text: "No. Performance has to be measured per group, and the data has to be checked for who is missing.", correct: true, why: "An average can hide a subgroup where the model fails badly." },
          { id: "b", text: "Yes, above 90 percent is considered fair.", correct: false, why: "There is no such threshold, and the average hides subgroup performance." },
          { id: "c", text: "Yes, if the test set was held out.", correct: false, why: "Holding out data makes the estimate honest, not the outcome fair." },
          { id: "d", text: "Only if the model is linear.", correct: false, why: "Model family does not settle the question either." },
        ],
      },
      {
        id: "q5",
        prompt: "A large share of the misclassified examples turn out to be mislabeled. What should you do?",
        options: [
          { id: "a", text: "Fix the labels and re-evaluate, since some of the measured error was never real.", correct: true, why: "Label errors put a floor under the error rate and can mislead every diagnosis that follows." },
          { id: "b", text: "Ignore it, since labels are given.", correct: false, why: "Label quality bounds what the model can learn." },
          { id: "c", text: "Train longer.", correct: false, why: "No amount of training fixes wrong targets." },
          { id: "d", text: "Switch to a larger network.", correct: false, why: "Capacity cannot compensate for bad labels." },
        ],
      },
    ],
    source: { label: "Watch the week on Coursera", url: C2 },
  },
];
