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

  {
    id: "c2w2u3",
    title: "The activation functions, compared",
    kicker: "Course 2, Week 2, Unit 3",
    minutes: 6,
    summary: "Four shapes, four jobs. What each one does to a gradient, and the one failure ReLU can produce.",
    covers: [
      "Linear, sigmoid, ReLU and leaky ReLU",
      "What each does to the gradient",
      "The dying ReLU problem",
      "Choosing by layer",
    ],
    blocks: [
      {
        kind: "lead",
        text: "The activation is the only nonlinear part of a network, so it decides both what the network can represent and how easily it trains.",
      },
      {
        kind: "analogy",
        text: "A valve on a pipe. A linear valve passes everything unchanged. A sigmoid valve closes gradually at both extremes, so nothing gets through once it is nearly shut. ReLU is a valve that is fully open above a threshold and fully closed below it, which is crude and cheap and works remarkably well.",
      },
      { kind: "h", text: "Four shapes" },
      {
        kind: "table",
        head: ["Activation", "Shape", "Derivative", "Where it goes"],
        rows: [
          ["Linear", "g(z) = z", "always 1", "regression output"],
          ["Sigmoid", "between 0 and 1", "peaks at 0.25, near 0 at the ends", "binary output"],
          ["ReLU", "max(0, z)", "1 above zero, 0 below", "hidden layers"],
          ["Leaky ReLU", "small slope below zero", "1 above, small constant below", "hidden layers when ReLU units die"],
        ],
      },
      {
        kind: "p",
        text: "The derivative column is the one that matters for training. A layer's gradient is scaled by its activation's slope, and those slopes multiply through the depth.",
      },
      {
        kind: "p",
        text: "A sigmoid's slope never exceeds 0.25. Ten layers of that multiplies to a number smaller than one in a million, so the early layers barely move. That is the vanishing gradient problem.",
      },
      {
        kind: "figure",
        fig: "sigmoid",
        caption:
          "The sigmoid's flattening at both ends is what starves deep networks of gradient. Its maximum slope is 0.25, at the middle, and it falls away from there.",
      },
      { kind: "h", text: "Why ReLU wins anyway" },
      {
        kind: "p",
        text: "For any positive input, ReLU's slope is exactly 1, so a gradient passing through it is not shrunk at all. Training is simply faster, and depth stops being a penalty.",
      },
      {
        kind: "p",
        text: "It is also cheap: a comparison against zero, rather than an exponential.",
      },
      {
        kind: "caveat",
        title: "A ReLU unit can die",
        text: "If a unit's weighted sum is negative for every example in the training set, its output is always zero, its gradient is always zero, and no update can ever change that. The unit is dead for the rest of training. Leaky ReLU exists for exactly this reason: a small slope below zero keeps a gradient flowing, so a badly initialized unit can recover. This is why watching the fraction of zero activations is a useful diagnostic, and why a model can look like it has plenty of capacity while a third of its units contribute nothing.",
      },
      {
        kind: "p",
        text: "One rule survives all of this: the activation in the output layer is chosen by the task, not by preference. Everything in this unit is about the hidden layers.",
      },
    ],
    quiz: [
      {
        id: "q1",
        prompt: "What is the maximum slope of the sigmoid?",
        options: [
          { id: "a", text: "0.25, at its middle.", correct: true, why: "The derivative peaks at a quarter and falls toward zero at both ends." },
          { id: "b", text: "1, everywhere.", correct: false, why: "That is ReLU above zero." },
          { id: "c", text: "Unbounded.", correct: false, why: "The sigmoid is smooth and bounded." },
          { id: "d", text: "Zero, everywhere.", correct: false, why: "Then nothing would train at all." },
        ],
      },
      {
        id: "q2",
        prompt: "Why does a stack of sigmoid layers train slowly?",
        options: [
          { id: "a", text: "Each layer multiplies the gradient by at most 0.25, so the product through many layers becomes tiny.", correct: true, why: "This is the vanishing gradient problem, and it hits the earliest layers hardest." },
          { id: "b", text: "Because sigmoid outputs are negative.", correct: false, why: "They are between 0 and 1." },
          { id: "c", text: "Because sigmoid cannot be differentiated.", correct: false, why: "It has a clean derivative." },
          { id: "d", text: "Because it uses more memory.", correct: false, why: "Memory is not the limiting factor." },
        ],
      },
      {
        id: "q3",
        prompt: "What is a dead ReLU unit?",
        options: [
          { id: "a", text: "A unit whose input stays negative for all examples, so its output and gradient are always zero.", correct: true, why: "With no gradient, no update can revive it." },
          { id: "b", text: "A unit with a very large weight.", correct: false, why: "Large weights are a different problem." },
          { id: "c", text: "A unit that has been removed from the network.", correct: false, why: "It is still there, contributing nothing." },
          { id: "d", text: "A unit whose bias is zero.", correct: false, why: "A zero bias is common and not the cause." },
        ],
      },
      {
        id: "q4",
        prompt: "What does leaky ReLU change?",
        options: [
          { id: "a", text: "It keeps a small slope below zero, so gradients can still flow there.", correct: true, why: "That small slope is what lets a badly placed unit recover." },
          { id: "b", text: "It caps the output at 1.", correct: false, why: "That is the sigmoid." },
          { id: "c", text: "It removes the bias.", correct: false, why: "The bias is unchanged." },
          { id: "d", text: "It makes the function quadratic.", correct: false, why: "It stays piecewise linear." },
        ],
      },
      {
        id: "q5",
        prompt: "Which activation belongs in the output layer of a binary classifier?",
        options: [
          { id: "a", text: "Sigmoid.", correct: true, why: "It produces one probability between 0 and 1, which is exactly what the task needs." },
          { id: "b", text: "ReLU.", correct: false, why: "Its output is unbounded above, so it cannot be read as a probability." },
          { id: "c", text: "Leaky ReLU.", correct: false, why: "Same problem: the output has no upper bound." },
          { id: "d", text: "Linear.", correct: false, why: "The output would not be constrained to the probability range." },
        ],
      },
    ],
    source: { label: "Watch the week on Coursera", url: C2 },
  },

  {
    id: "c2w2u4",
    title: "The Adam optimizer",
    kicker: "Course 2, Week 2, Unit 4",
    minutes: 5,
    summary: "One learning rate for every parameter is a compromise. Adam gives each parameter its own, and it is the default for a reason.",
    covers: [
      "Why a single learning rate is a compromise",
      "Momentum, in one sentence",
      "What Adam adapts",
      "What Adam does not fix",
    ],
    blocks: [
      {
        kind: "lead",
        text: "Gradient descent uses one step size for every parameter. Adam adjusts the step per parameter, using the recent history of that parameter's gradients.",
      },
      {
        kind: "analogy",
        text: "Walking downhill with one stride length works on a uniform slope. On ground where some directions are steep and others nearly flat, you want long strides across the flat parts and short ones down the cliffs. Adam measures the local terrain per direction and sets each stride accordingly.",
      },
      {
        kind: "p",
        text: "Course 1 spent a unit on this problem and solved it by scaling the features. Adam solves it inside the optimizer instead, which matters because feature scaling cannot fix every case.",
      },
      { kind: "h", text: "Two running averages" },
      {
        kind: "steps",
        items: [
          { label: "First moment", text: "A running average of the gradient itself. If recent gradients point the same way, the step grows in that direction, which is momentum." },
          { label: "Second moment", text: "A running average of the squared gradient. A parameter whose gradient has been large gets its step divided down." },
          { label: "The update", text: "Step size becomes roughly alpha times the first average divided by the square root of the second. Noisy, large-gradient parameters move less; quiet ones move more." },
        ],
      },
      {
        kind: "p",
        text: "The practical effect: Adam usually trains acceptably with almost no tuning, which is why it is the default in most frameworks for most problems.",
      },
      {
        kind: "example",
        title: "Two parameters, two step sizes",
        steps: [
          "Parameter A has had gradients around 10 for many steps. Its second moment is large, so its effective step is divided by a large number and shrinks.",
          "Parameter B has had gradients around 0.01. Its second moment is tiny, so its effective step is divided by a small number and grows.",
          "Under plain gradient descent with alpha = 0.01, A would jump far and B would barely move.",
          "Under Adam, both make visible progress in the same iteration.",
        ],
        result: "The optimizer is doing the scaling that feature scaling would have done, but per parameter and automatically.",
      },
      {
        kind: "caveat",
        title: "Adam is a good default, not a free lunch",
        text: "The learning rate still matters: the default is usually 0.001, and a badly chosen value still fails. Adam can also generalize slightly worse than a well tuned momentum method on some problems, and it costs more memory because it stores two extra numbers per parameter. It also does not fix bad data, a wrong loss, or a model that is too small. Treat it as a strong starting point that removes one tuning burden, not as a substitute for understanding the training loop.",
      },
      {
        kind: "p",
        text: "The safest habit: start with Adam at its default, get the model learning at all, then tune deliberately rather than changing five settings at once.",
      },
    ],
    quiz: [
      {
        id: "q1",
        prompt: "What does Adam adapt?",
        options: [
          { id: "a", text: "The effective step size for each parameter, from that parameter's recent gradients.", correct: true, why: "Two running averages, of the gradient and of its square, set a per-parameter step." },
          { id: "b", text: "The number of layers.", correct: false, why: "Architecture is fixed before training." },
          { id: "c", text: "The activation functions.", correct: false, why: "Activations are part of the model, not the optimizer." },
          { id: "d", text: "The training labels.", correct: false, why: "Labels are data and are never modified by the optimizer." },
        ],
      },
      {
        id: "q2",
        prompt: "A parameter's gradients have been large for many steps. What does Adam do to its step?",
        options: [
          { id: "a", text: "Divides it down, because the second moment is large.", correct: true, why: "The squared-gradient average in the denominator shrinks the effective step." },
          { id: "b", text: "Increases it without limit.", correct: false, why: "That would be unstable." },
          { id: "c", text: "Leaves it exactly at alpha.", correct: false, why: "Plain gradient descent does that; Adam does not." },
          { id: "d", text: "Sets it to zero.", correct: false, why: "The parameter keeps learning, just more slowly." },
        ],
      },
      {
        id: "q3",
        prompt: "What is the first moment in Adam a running average of?",
        options: [
          { id: "a", text: "The gradient itself.", correct: true, why: "Averaging the gradient gives momentum: consistent directions accumulate." },
          { id: "b", text: "The squared gradient.", correct: false, why: "That is the second moment." },
          { id: "c", text: "The weights.", correct: false, why: "The weights are what is being updated." },
          { id: "d", text: "The loss.", correct: false, why: "The loss is a single number per batch, not per parameter." },
        ],
      },
      {
        id: "q4",
        prompt: "You switch to Adam. Does the learning rate stop mattering?",
        options: [
          { id: "a", text: "No. Adam has a default such as 0.001, and a badly chosen value still trains badly.", correct: true, why: "Adam removes some tuning burden, not all of it." },
          { id: "b", text: "Yes, Adam chooses it entirely.", correct: false, why: "It adapts relative steps but still scales them by the rate you give it." },
          { id: "c", text: "Yes, but only for small networks.", correct: false, why: "Size does not change the argument." },
          { id: "d", text: "Only if the data is unscaled.", correct: false, why: "Scaling changes how much the rate matters, not whether it does." },
        ],
      },
      {
        id: "q5",
        prompt: "What is a real cost of using Adam?",
        options: [
          { id: "a", text: "It stores two extra values per parameter, so it needs more memory.", correct: true, why: "Both running averages are kept for every parameter." },
          { id: "b", text: "It cannot train convolutional layers.", correct: false, why: "It applies to any parameter set." },
          { id: "c", text: "It requires one-hot labels.", correct: false, why: "Label encoding is independent of the optimizer." },
          { id: "d", text: "It removes the need for a cost function.", correct: false, why: "A cost is still required." },
        ],
      },
    ],
    source: { label: "Watch the week on Coursera", url: C2 },
  },

  {
    id: "c2w2u5",
    title: "Convolutional layers, as a special case",
    kicker: "Course 2, Week 2, Unit 5",
    minutes: 5,
    summary: "A dense layer on an image wastes almost all its weights. A convolution reuses one small set of them everywhere.",
    covers: [
      "Why a dense layer fails on images",
      "What a convolution computes",
      "Parameter sharing and translation",
      "The assumption a convolution bakes in",
    ],
    blocks: [
      {
        kind: "lead",
        text: "A dense layer treats every pixel as an unrelated input. On an image that is enormously wasteful, and a convolution fixes it by reusing the same small filter everywhere.",
      },
      {
        kind: "analogy",
        text: "A dense layer is a person who memorizes the answer for every square centimeter of every photograph. A convolution is a magnifying glass with a pattern etched on it, slid across the picture. One pattern, checked everywhere.",
      },
      {
        kind: "p",
        text: "Count the parameters. A one-megapixel image connected densely to a thousand hidden units needs a billion weights, for one layer.",
      },
      {
        kind: "p",
        text: "A 3 by 3 filter has nine weights plus a bias, and it is applied at every position. That is ten parameters, whatever the image size.",
      },
      { kind: "h", text: "What it computes" },
      {
        kind: "p",
        text: "At each position, the filter multiplies its nine weights by the nine pixels underneath, adds them up, and passes the result through an activation. Then it moves one step and repeats.",
      },
      {
        kind: "p",
        text: "The output is a map of how strongly that pattern appears at each location. Several filters give several maps, one per pattern.",
      },
      {
        kind: "example",
        title: "Detecting a vertical edge",
        steps: [
          "Take a filter with positive weights in the middle column and negative weights on the sides.",
          "Over a region that is uniformly gray, the positives and negatives cancel and the output is near zero.",
          "Over a sharp vertical edge, one side is bright and the other dark, so the sum is large.",
          "Slide it across the image and the output map is bright exactly where vertical edges are.",
        ],
        result: "Nobody wrote that filter by hand. Training finds weights that make the filter useful for the final prediction, and edge detectors are what the first layers often end up with.",
      },
      {
        kind: "p",
        text: "Because the same weights are used at every position, the network learns a pattern once and finds it anywhere. That property is translation invariance, and it is the reason a convolution needs so few parameters.",
      },
      {
        kind: "caveat",
        title: "A convolution encodes an assumption",
        text: "Reusing the same filter everywhere assumes that a pattern means the same thing wherever it appears, and that nearby pixels matter more than distant ones. That is true of images and audio, and false for a table of customer records, where the columns have no spatial order and swapping two of them changes nothing. Applying a convolutional architecture to tabular data because it worked on images is a common mistake, and the fix is a dense network, not a cleverer convolution.",
      },
      {
        kind: "p",
        text: "This course treats convolutions as one special kind of layer that fits into the same forward pass. The full treatment belongs to a later course, and nothing in the training loop changes.",
      },
    ],
    quiz: [
      {
        id: "q1",
        prompt: "Why is a dense layer wasteful on a large image?",
        options: [
          { id: "a", text: "Every pixel gets its own weight, so the parameter count explodes.", correct: true, why: "A million pixels into a thousand units is a billion weights for one layer." },
          { id: "b", text: "Because images have no labels.", correct: false, why: "Labeled image datasets are the standard case." },
          { id: "c", text: "Because dense layers cannot use gradient descent.", correct: false, why: "They can; the problem is size." },
          { id: "d", text: "Because pixels are not numbers.", correct: false, why: "They are numbers, which is why a dense layer is possible at all." },
        ],
      },
      {
        id: "q2",
        prompt: "How many weights does a 3 by 3 filter have, excluding the bias?",
        options: [
          { id: "a", text: "9", correct: true, why: "Nine positions, one weight each, reused across the whole image." },
          { id: "b", text: "One per pixel in the image.", correct: false, why: "That is the dense layer's approach." },
          { id: "c", text: "3", correct: false, why: "Three is the width, not the count." },
          { id: "d", text: "It depends on the image size.", correct: false, why: "The filter size is fixed, which is the whole point." },
        ],
      },
      {
        id: "q3",
        prompt: "What does using the same weights at every position give you?",
        options: [
          { id: "a", text: "A pattern learned once is detected anywhere in the image.", correct: true, why: "That is parameter sharing, and it is why convolutions are efficient." },
          { id: "b", text: "Guaranteed accuracy.", correct: false, why: "It is an architectural choice, not a guarantee." },
          { id: "c", text: "Fewer layers needed.", correct: false, why: "Depth is a separate decision." },
          { id: "d", text: "The ability to skip training.", correct: false, why: "The filter weights still have to be learned." },
        ],
      },
      {
        id: "q4",
        prompt: "Why is a convolutional architecture a poor fit for a table of customer records?",
        options: [
          { id: "a", text: "Because columns have no spatial order, so sharing a filter across them assumes a structure that is not there.", correct: true, why: "Convolutions assume locality and translation, which tables do not have." },
          { id: "b", text: "Because tables are too small.", correct: false, why: "Size is not the issue." },
          { id: "c", text: "Because tables cannot be normalized.", correct: false, why: "They can be, and that is standard practice." },
          { id: "d", text: "Because convolutions require color images.", correct: false, why: "They work on any grid of numbers." },
        ],
      },
      {
        id: "q5",
        prompt: "What do the first convolutional layers of a trained image network often learn?",
        options: [
          { id: "a", text: "Simple patterns such as edges and color boundaries.", correct: true, why: "The early filters tend to pick up local contrast, and later layers combine them." },
          { id: "b", text: "The exact class labels.", correct: false, why: "Labels are the target, not a feature the filters detect." },
          { id: "c", text: "The loss function.", correct: false, why: "The loss is not part of the data." },
          { id: "d", text: "Random noise, by construction.", correct: false, why: "Training shapes the filters toward useful patterns." },
        ],
      },
    ],
    source: { label: "Watch the week on Coursera", url: C2 },
  },

  {
    id: "c2w2u6",
    title: "Putting training in code",
    kicker: "Course 2, Week 2, Unit 6",
    minutes: 5,
    summary: "Compile, fit, evaluate. Three calls, and the three places a first network usually goes wrong.",
    covers: [
      "Compiling with a loss and an optimizer",
      "Fitting, and what the printed numbers mean",
      "Evaluating on data the model never saw",
      "The three common first failures",
    ],
    blocks: [
      {
        kind: "lead",
        text: "Training a network in Keras is three calls. Knowing what each one does is what separates a working model from a plausible-looking number.",
      },
      {
        kind: "analogy",
        text: "Compile is choosing the rules of the game: how a mistake is scored and how players may move. Fit is playing the games. Evaluate is the referee checking the result on matches nobody practiced.",
      },
      {
        kind: "code",
        title: "Compile, fit, evaluate",
        text: `model.compile(
    loss="binary_crossentropy",
    optimizer=keras.optimizers.Adam(0.001),
    metrics=["accuracy"],
)
history = model.fit(X_train, y_train, epochs=20)
test_loss, test_acc = model.evaluate(X_test, y_test)`,
      },
      { kind: "h", text: "What the printed numbers mean" },
      {
        kind: "p",
        text: "During fit, the loss printed after each epoch is the training loss: the average cost over the batches the model just learned from.",
      },
      {
        kind: "p",
        text: "That number is guaranteed to improve with more training in a way that held-out performance is not. It measures effort, not quality.",
      },
      {
        kind: "p",
        text: "The evaluate call is the one that matters. It runs the same forward pass on data the model has never seen and reports the loss and metrics there.",
      },
      {
        kind: "example",
        title: "Reading a first run",
        steps: [
          "Training loss 0.02, training accuracy 0.999, test accuracy 0.71. The gap is the finding: the model memorized the training set.",
          "Training loss 0.69, test accuracy 0.50 on a balanced binary problem. The model has learned nothing; 0.69 is the loss of a coin flip.",
          "Training loss 0.31, test accuracy 0.89. Both numbers moved together, which is what a healthy run looks like.",
        ],
        result: "Two numbers side by side tell you more than either alone. The training set is what the model was allowed to see; the test set is the only honest measure.",
      },
      { kind: "h", text: "The three common first failures" },
      {
        kind: "list",
        items: [
          "Loss does not move: wrong label encoding, a mismatched loss, or a learning rate far too small.",
          "Loss becomes NaN: a learning rate far too large, or unnormalized inputs.",
          "Test accuracy stuck at chance: the labels are shuffled relative to the features, or the classes are not what you think.",
        ],
      },
      {
        kind: "caveat",
        title: "Do not tune against the test set",
        text: "If you change the architecture, the learning rate and the epochs while watching test accuracy, the test set stops being a measure of anything and becomes part of training. The standard fix is three splits: train to fit, validation to choose, test once at the end. Course 2 week 3 makes this systematic, and the discipline is worth adopting now, before a number you like convinces you to keep looking at the test set.",
      },
    ],
    quiz: [
      {
        id: "q1",
        prompt: "What does compile specify?",
        options: [
          { id: "a", text: "The loss, the optimizer and the metrics to report.", correct: true, why: "It sets the rules of training before any weight moves." },
          { id: "b", text: "The number of layers.", correct: false, why: "The architecture is built before compiling." },
          { id: "c", text: "The training data.", correct: false, why: "Data is passed to fit." },
          { id: "d", text: "The final weights.", correct: false, why: "Weights are learned during fit." },
        ],
      },
      {
        id: "q2",
        prompt: "The loss printed during fit is which quantity?",
        options: [
          { id: "a", text: "The training loss over the batches just seen.", correct: true, why: "It measures the data the model is learning from, which is why it always looks better than the honest number." },
          { id: "b", text: "The test loss.", correct: false, why: "The test set is not used during fit." },
          { id: "c", text: "The validation accuracy.", correct: false, why: "That requires a validation split and is reported separately." },
          { id: "d", text: "The number of parameters.", correct: false, why: "That is a property of the architecture." },
        ],
      },
      {
        id: "q3",
        prompt: "Training accuracy is 0.999 and test accuracy is 0.71. What is the diagnosis?",
        options: [
          { id: "a", text: "Overfitting.", correct: true, why: "The model fits the training set far better than new data, which is the definition." },
          { id: "b", text: "Underfitting.", correct: false, why: "Training accuracy would be low in that case." },
          { id: "c", text: "A learning rate that is too small.", correct: false, why: "That would show as slow progress on both." },
          { id: "d", text: "Too little training.", correct: false, why: "The training set is already memorized." },
        ],
      },
      {
        id: "q4",
        prompt: "A binary model reports training loss 0.69 and test accuracy 0.50. What does that suggest?",
        options: [
          { id: "a", text: "It has learned nothing; those are the numbers of a coin flip.", correct: true, why: "The cross entropy of a 50 percent guess on a balanced problem is 0.69." },
          { id: "b", text: "It is well calibrated.", correct: false, why: "It is not predicting anything useful." },
          { id: "c", text: "It is overfitting.", correct: false, why: "Overfitting requires a good training fit." },
          { id: "d", text: "It needs more epochs and nothing else.", correct: false, why: "Something is wrong with the setup, not the duration." },
        ],
      },
      {
        id: "q5",
        prompt: "Why should architecture choices not be made by watching test accuracy?",
        options: [
          { id: "a", text: "Because the test set then influences the model, so it stops being an unbiased measure.", correct: true, why: "Choosing against it leaks information from it, which is what a validation set exists to prevent." },
          { id: "b", text: "Because test accuracy is always wrong.", correct: false, why: "It is a fine measure, used once." },
          { id: "c", text: "Because training accuracy is more accurate.", correct: false, why: "Training accuracy is the least informative number." },
          { id: "d", text: "Because the test set is smaller.", correct: false, why: "Size is not the issue; repeated use is." },
        ],
      },
    ],
    source: { label: "Watch the week on Coursera", url: C2 },
  },
];
