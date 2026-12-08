import type { Unit } from "../types";

const C2 = "https://www.coursera.org/learn/advanced-learning-algorithms";

export const week5: Unit[] = [
  {
    id: "c2w2u1",
    title: "Training a network",
    kicker: "Course 2, Week 2, Unit 1",
    minutes: 5,
    summary: "The loop from course 1, unchanged in spirit: a cost, a gradient, an update. What changes is how the gradient is computed.",
    covers: [
      "The three pieces training needs",
      "Loss, optimizer and epochs",
      "Why backpropagation is not a new idea",
      "What a batch means in practice",
    ],
    blocks: [
      {
        kind: "lead",
        text: "Training a network is the loop from course 1 with more parameters. A cost measures the miss, a gradient says which way to move, and an optimizer takes the step.",
      },
      {
        kind: "analogy",
        text: "The same walk downhill as week 1 of course 1, on a surface with millions of dimensions instead of two. The rule for taking a step has not changed. Only the terrain got bigger.",
      },
      {
        kind: "p",
        text: "Three things have to be chosen before training: a loss function, which measures the miss; an optimizer, which decides the step; and the number of epochs, which is how many passes over the data.",
      },
      {
        kind: "p",
        text: "The loss is chosen to match the output. Cross entropy for a sigmoid or softmax output, squared error for a linear one.",
      },
      { kind: "h", text: "The loop, in words" },
      {
        kind: "steps",
        items: [
          { label: "Forward pass", text: "Run a batch of examples through the network and get predictions." },
          { label: "Loss", text: "Compare predictions with labels and average the cost over the batch." },
          { label: "Backward pass", text: "Compute the gradient of that cost with respect to every weight. This is backpropagation." },
          { label: "Update", text: "Move every weight a small step downhill. Then repeat on the next batch." },
        ],
      },
      {
        kind: "p",
        text: "Backpropagation is not a new learning rule. It is an efficient way to compute the same derivatives you computed by hand in course 1, applied through a composition of layers. The chain rule does the work.",
      },
      {
        kind: "caveat",
        title: "An epoch is not a measure of quality",
        text: "An epoch is one pass over the training set. More epochs do not mean a better model: past a point the training cost keeps falling while held-out performance gets worse, which is overfitting. The number to watch is the held-out loss, and the stopping point is where that stops improving. This is why course 2 spends a whole week on evaluation, and why the number of epochs is a setting to search rather than a value to maximize.",
      },
      {
        kind: "p",
        text: "A batch is a slice of the training set used for one update. Small batches make each step noisy but frequent; large batches make each step accurate but expensive. Both converge, at different speeds and with different stability.",
      },
    ],
    quiz: [
      {
        id: "q1",
        prompt: "What are the three pieces training needs?",
        options: [
          { id: "a", text: "A loss function, an optimizer and a number of epochs.", correct: true, why: "Loss measures the miss, the optimizer takes the step, epochs count the passes." },
          { id: "b", text: "A test set, a validation set and a training set.", correct: false, why: "Those are data splits, needed for evaluation rather than for the update itself." },
          { id: "c", text: "An activation, a bias and a weight.", correct: false, why: "Those are parts of the model, not parts of the training loop." },
          { id: "d", text: "A learning rate, a sigmoid and a matrix.", correct: false, why: "Only the learning rate belongs to that list." },
        ],
      },
      {
        id: "q2",
        prompt: "What does backpropagation compute?",
        options: [
          { id: "a", text: "The gradient of the loss with respect to every weight, efficiently.", correct: true, why: "It applies the chain rule through the layers, reusing intermediate results." },
          { id: "b", text: "The optimal weights directly.", correct: false, why: "It gives a direction, not the answer." },
          { id: "c", text: "The loss value alone.", correct: false, why: "The forward pass gives the loss; backprop gives the derivatives." },
          { id: "d", text: "A new set of features.", correct: false, why: "Features are the input, not something backprop produces." },
        ],
      },
      {
        id: "q3",
        prompt: "What is an epoch?",
        options: [
          { id: "a", text: "One pass over the whole training set.", correct: true, why: "With batching, that pass is split into several updates." },
          { id: "b", text: "One weight update.", correct: false, why: "One update uses one batch, not the whole set." },
          { id: "c", text: "One layer of the network.", correct: false, why: "Layers are structure, not training time." },
          { id: "d", text: "One evaluation on the test set.", correct: false, why: "Evaluation is separate from training passes." },
        ],
      },
      {
        id: "q4",
        prompt: "Training loss keeps falling while held-out loss rises. What is happening?",
        options: [
          { id: "a", text: "Overfitting: the model is learning the training set's noise.", correct: true, why: "The divergence between the two curves is the signature." },
          { id: "b", text: "The optimizer is broken.", correct: false, why: "It is doing its job, minimizing the training cost." },
          { id: "c", text: "The learning rate is too small.", correct: false, why: "That shows as slow progress, not a widening gap." },
          { id: "d", text: "The network needs more layers.", correct: false, why: "More capacity would make the gap worse." },
        ],
      },
      {
        id: "q5",
        prompt: "Why does batch size affect training?",
        options: [
          { id: "a", text: "Smaller batches give noisier but more frequent updates; larger ones give steadier but rarer updates.", correct: true, why: "That tradeoff is the practical meaning of the batch size setting." },
          { id: "b", text: "Larger batches always generalize better.", correct: false, why: "Not always, and the effect depends on the problem and the schedule." },
          { id: "c", text: "Batch size changes the number of parameters.", correct: false, why: "The architecture is fixed; batching only groups examples." },
          { id: "d", text: "Batch size only matters for images.", correct: false, why: "It applies to any gradient based training." },
        ],
      },
    ],
    source: { label: "Watch the week on Coursera", url: C2 },
  },

  {
    id: "c2w2u2",
    title: "Softmax and many classes",
    kicker: "Course 2, Week 2, Unit 2",
    minutes: 6,
    summary: "Ten classes, ten outputs, one probability distribution. Softmax is the sigmoid's generalization, and cross entropy is its cost.",
    covers: [
      "Softmax as a normalized exponential",
      "Why the outputs sum to one",
      "Cross entropy for multiclass",
      "Reading the prediction with argmax",
    ],
    blocks: [
      {
        kind: "lead",
        text: "For more than two classes, the output layer produces one number per class and then turns them into a distribution. That normalization is softmax.",
      },
      {
        kind: "analogy",
        text: "A panel of judges each scoring a contestant out of ten, then the scores being converted into shares of the total. Individual scores are arbitrary; the shares are what let you say how likely each contestant is to win.",
      },
      {
        kind: "formula",
        text: "a_j = e to the z_j, divided by the sum over k of e to the z_k",
        caption: "Every output is positive, and the whole vector sums to exactly 1.",
      },
      {
        kind: "p",
        text: "Each raw score is exponentiated, which makes it positive and exaggerates differences, then divided by the total so the numbers become shares.",
      },
      {
        kind: "p",
        text: "With two classes, softmax reduces to the sigmoid. That is not a coincidence: both are ways of turning scores into probabilities, and the sigmoid is the two-class case.",
      },
      { kind: "h", text: "The cost that goes with it" },
      {
        kind: "p",
        text: "Multiclass problems use categorical cross entropy. For a single example it is the negative log of the probability the model assigned to the correct class.",
      },
      {
        kind: "p",
        text: "So a model that gives the right class 0.9 pays a little, and a model that gives it 0.01 pays a lot. The same logic as the logistic loss, extended to more than two answers.",
      },
      {
        kind: "example",
        title: "Three classes, worked",
        steps: [
          "Raw scores z = (2, 1, 0). Exponentiate: (7.39, 2.72, 1.00). The total is 11.11.",
          "Divide: (0.67, 0.24, 0.09). They sum to 1, so the model favors class 1 clearly.",
          "If the true class is 1, the loss is -log(0.67) = 0.40.",
          "If the true class is 3, the loss is -log(0.09) = 2.41. Being confidently wrong costs much more.",
        ],
        result: "Cross entropy reads the probability the model gave to the truth, and charges the negative log of it.",
      },
      {
        kind: "p",
        text: "At prediction time you take the class with the highest probability. The probability itself is still worth keeping, since it tells you how sure the model is.",
      },
      {
        kind: "caveat",
        title: "Labels need the right encoding",
        text: "Keras distinguishes sparse categorical cross entropy, where labels are integers, from categorical cross entropy, where labels are one-hot vectors. Using the wrong one trains a model that appears to run and learns nothing useful, because every label is compared against the wrong target shape. This is one of the most common silent mistakes in a first multiclass project, and it is worth checking the label shape before the first epoch.",
      },
    ],
    quiz: [
      {
        id: "q1",
        prompt: "What property does softmax guarantee about its outputs?",
        options: [
          { id: "a", text: "They are all positive and sum to 1.", correct: true, why: "Exponentiation makes them positive and the division makes them a distribution." },
          { id: "b", text: "They are all integers.", correct: false, why: "They are continuous values between 0 and 1." },
          { id: "c", text: "Exactly one is 1 and the rest are 0.", correct: false, why: "That would be a hard label, not a probability." },
          { id: "d", text: "They are all equal.", correct: false, why: "Equal outputs would mean the model cannot distinguish the classes." },
        ],
      },
      {
        id: "q2",
        prompt: "With scores (2, 1, 0), which class does the model predict?",
        options: [
          { id: "a", text: "The first, with probability about 0.67.", correct: true, why: "Exponentiating and normalizing gives (0.67, 0.24, 0.09)." },
          { id: "b", text: "The last, since 0 is the lowest score.", correct: false, why: "The lowest score gets the lowest probability." },
          { id: "c", text: "All three equally.", correct: false, why: "The scores differ, so the probabilities do too." },
          { id: "d", text: "It cannot be determined without the labels.", correct: false, why: "The prediction comes from the scores alone; the labels only enter the loss." },
        ],
      },
      {
        id: "q3",
        prompt: "The true class is 3 and the model gave it probability 0.09. What is the loss?",
        options: [
          { id: "a", text: "About 2.41", correct: true, why: "The negative log of 0.09 is about 2.41, a large charge for a confident miss." },
          { id: "b", text: "About 0.09", correct: false, why: "That is the probability, not the loss." },
          { id: "c", text: "About 0.40", correct: false, why: "That is the loss if the correct class had probability 0.67." },
          { id: "d", text: "Zero, since probabilities are always valid.", correct: false, why: "A valid probability can still be wrong, and the loss measures how wrong." },
        ],
      },
      {
        id: "q4",
        prompt: "Why does softmax reduce to the sigmoid when there are two classes?",
        options: [
          { id: "a", text: "Because the two scores compete for a total of 1, which is exactly the sigmoid's shape.", correct: true, why: "With two classes, normalizing two exponentials gives the logistic function." },
          { id: "b", text: "Because the sigmoid is faster.", correct: false, why: "The equivalence is mathematical, not a speed choice." },
          { id: "c", text: "Because two classes always use cross entropy.", correct: false, why: "The loss choice is separate from the equivalence." },
          { id: "d", text: "It does not; the two are unrelated.", correct: false, why: "The sigmoid is the two-class case of softmax." },
        ],
      },
      {
        id: "q5",
        prompt: "A multiclass model trains but predicts the same class every time, and the loss barely moves. What is worth checking first?",
        options: [
          { id: "a", text: "The label encoding: integers or one-hot, matched to the loss.", correct: true, why: "A mismatch between label shape and loss is a classic silent failure that leaves the model unable to learn." },
          { id: "b", text: "The number of epochs.", correct: false, why: "More epochs will not fix a wrong target shape." },
          { id: "c", text: "The batch size.", correct: false, why: "Batching affects dynamics, not the meaning of the labels." },
          { id: "d", text: "The number of hidden layers.", correct: false, why: "Capacity is not the issue if the targets are malformed." },
        ],
      },
    ],
    source: { label: "Watch the week on Coursera", url: C2 },
  },
];
