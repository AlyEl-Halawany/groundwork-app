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
];
