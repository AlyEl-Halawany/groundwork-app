import type { Unit } from "../types";

const C2 = "https://www.coursera.org/learn/advanced-learning-algorithms";

export const week4: Unit[] = [
  {
    id: "c2w1u1",
    title: "A neuron is a small regression",
    kicker: "Course 2, Week 1, Unit 1",
    minutes: 5,
    summary: "The building block of a neural network is the model from course 1, wrapped in one extra function.",
    covers: [
      "A neuron as a weighted sum plus an activation",
      "Where logistic regression reappears",
      "The layer notation",
      "What a single neuron still cannot do",
    ],
    blocks: [
      {
        kind: "lead",
        text: "A neuron is a weighted sum of its inputs, plus a bias, passed through a function. That is the same object as course 1, with a new name and a new place to stand.",
      },
      {
        kind: "analogy",
        text: "Think of a panel of specialists rather than one generalist. Each specialist looks at the same evidence, weighs it their own way, and reports a single number: how strongly they think their own pattern is present. A neuron is one specialist.",
      },
      {
        kind: "formula",
        text: "z = w . x + b      a = g(z)",
        caption: "w . x + b is the weighted sum from course 1. g is the activation function.",
      },
      {
        kind: "p",
        text: "The weighted sum is familiar: one weight per input, one bias, add them up. What is new is g, the activation, which reshapes that number before it leaves the neuron.",
      },
      {
        kind: "p",
        text: "If g is the sigmoid, the neuron is exactly logistic regression. That is worth sitting with: the classifier from course 1 is one neuron, and everything in course 2 is built by putting many of them together.",
      },
      { kind: "h", text: "Why bother with the new name" },
      {
        kind: "p",
        text: "The name matters because neurons are used in bulk. A layer holds several of them side by side, all reading the same inputs and each with its own weights.",
      },
      {
        kind: "p",
        text: "Each neuron in a layer produces one number, and the next layer reads those numbers as its inputs. The outputs of one layer become the inputs of the next.",
      },
      {
        kind: "figure",
        fig: "sigmoid",
        caption:
          "The sigmoid, the activation most often used to illustrate a neuron. It squashes any weighted sum into a number between 0 and 1.",
      },
      { kind: "h", text: "Notation, and why the brackets" },
      {
        kind: "table",
        head: ["Symbol", "Means"],
        rows: [
          ["a", "activation, the neuron's output"],
          ["a^(i)", "activation for training example i"],
          ["a_j^[l]", "activation of neuron j in layer l"],
          ["w_j^[l], b_j^[l]", "that neuron's weights and bias"],
          ["x", "the input vector, which is layer 0"],
        ],
      },
      {
        kind: "p",
        text: "Square brackets mark the layer, round brackets mark the example. Two brackets in one symbol looks fussy for a week, and then it becomes the only unambiguous way to say what you mean.",
      },
      {
        kind: "example",
        title: "One neuron, three inputs",
        steps: [
          "Inputs: 2, 1 and 0.5. Weights: 0.5, 1 and -2. Bias: 0.1.",
          "Weighted sum: 0.5 times 2 + 1 times 1 + (-2) times 0.5 + 0.1 = 1 + 1 - 1 + 0.1 = 1.1.",
          "With a sigmoid activation, a = 1 / (1 + e to the -1.1) = 0.75.",
          "The neuron reports 0.75, which the next layer reads as one of its inputs.",
        ],
        result: "Every neuron in a network does exactly this. The complexity comes from how many of them there are and how they are wired, never from what one of them does.",
      },
      {
        kind: "caveat",
        title: "One neuron is still a linear model",
        text: "A single neuron with a sigmoid is logistic regression, and a single neuron with no activation is linear regression. Neither can do more than the course 1 models could, whatever the diagram looks like. All of the new power in course 2 comes from stacking layers with nonlinear activations, which is the subject of the next two units. If you removed the activations, a hundred layers would collapse into one weighted sum.",
      },
      {
        kind: "p",
        text: "So the interesting question is not what a neuron does. It is what happens when a layer of them feeds another layer, which is where the next unit starts.",
      },
    ],
    quiz: [
      {
        id: "q1",
        prompt: "What does a single neuron compute?",
        options: [
          { id: "a", text: "A weighted sum of its inputs plus a bias, passed through an activation function.", correct: true, why: "Two steps: the linear score, then the activation that reshapes it." },
          { id: "b", text: "The average of its inputs.", correct: false, why: "An average is a special case with equal weights, not the general form." },
          { id: "c", text: "A decision tree over the inputs.", correct: false, why: "Trees are a different model family, covered later in course 2." },
          { id: "d", text: "A probability with no linear part.", correct: false, why: "The probability comes from applying the sigmoid to a linear score." },
        ],
      },
      {
        id: "q2",
        prompt: "A neuron with a sigmoid activation is equivalent to which course 1 model?",
        options: [
          { id: "a", text: "Linear regression.", correct: false, why: "That has no sigmoid, so its output is unbounded." },
          { id: "b", text: "Logistic regression.", correct: true, why: "Same weighted sum, same sigmoid, same probability output." },
          { id: "c", text: "A decision tree.", correct: false, why: "A tree splits on thresholds rather than summing weights." },
          { id: "d", text: "K-means clustering.", correct: false, why: "Clustering has no labels and no such output." },
        ],
      },
      {
        id: "q3",
        prompt: "With inputs 2 and 1, weights 0.5 and 1, bias 0.1, what is the weighted sum?",
        options: [
          { id: "a", text: "2.1", correct: true, why: "0.5 times 2 = 1, plus 1 times 1 = 1, plus 0.1 = 2.1." },
          { id: "b", text: "1.6", correct: false, why: "That drops the bias." },
          { id: "c", text: "3.1", correct: false, why: "That adds the bias twice or misweights an input." },
          { id: "d", text: "1.0", correct: false, why: "That is the contribution of the first input alone." },
        ],
      },
      {
        id: "q4",
        prompt: "What does the superscript in square brackets, as in a_j^[2], refer to?",
        options: [
          { id: "a", text: "The training example.", correct: false, why: "That is the round-bracket superscript." },
          { id: "b", text: "The layer number.", correct: true, why: "Square brackets mark the layer, round brackets the example." },
          { id: "c", text: "The power of the activation.", correct: false, why: "It is an index, not an exponent." },
          { id: "d", text: "The number of neurons.", correct: false, why: "That is the size of the layer, not its index." },
        ],
      },
      {
        id: "q5",
        prompt: "Why can a single neuron not solve a problem that logistic regression could not?",
        options: [
          { id: "a", text: "Because it computes the same function: a weighted sum with a nonlinearity.", correct: true, why: "The new capability comes from layers, not from renaming the model." },
          { id: "b", text: "Because it has too few parameters.", correct: false, why: "It has exactly the parameters logistic regression has." },
          { id: "c", text: "Because it cannot take more than one input.", correct: false, why: "It takes as many inputs as you give it." },
          { id: "d", text: "Because it cannot be trained with gradient descent.", correct: false, why: "It is trained the same way." },
        ],
      },
    ],
    source: { label: "Watch the week on Coursera", url: C2 },
  },

  {
    id: "c2w1u2",
    title: "Layers and forward propagation",
    kicker: "Course 2, Week 1, Unit 2",
    minutes: 6,
    summary: "Stack neurons into layers, feed one layer's outputs into the next, and read the answer off the end.",
    covers: [
      "Input, hidden and output layers",
      "Forward propagation, layer by layer",
      "A worked pass through a small network",
      "Why hidden layers build intermediate features",
    ],
    blocks: [
      {
        kind: "lead",
        text: "A network is layers of neurons where each layer's outputs become the next layer's inputs. Forward propagation is the one-directional pass that turns an input into a prediction.",
      },
      {
        kind: "analogy",
        text: "An assembly line. The first station looks at raw material and reports a few measurements. The next station looks only at those measurements, not at the raw material, and reports a few of its own. By the last station the reports describe something the first station could never have named directly.",
      },
      {
        kind: "p",
        text: "The input layer holds the features. It computes nothing; it is the data.",
      },
      {
        kind: "p",
        text: "Hidden layers are the ones in between. Their outputs are not the answer and are not in the data. They are intermediate quantities the network invents.",
      },
      {
        kind: "p",
        text: "The output layer produces the final prediction, which in a classification problem is a probability.",
      },
      { kind: "h", text: "The pass, in order" },
      {
        kind: "steps",
        items: [
          { label: "Layer 1", text: "Each neuron takes the input vector, computes its weighted sum plus bias, and applies the activation. The outputs form a new vector a^[1]." },
          { label: "Layer 2", text: "Each neuron now reads a^[1] instead of the raw inputs, and produces a^[2] the same way." },
          { label: "Output layer", text: "The last layer reads the previous activations and produces the final number, or numbers, one per class." },
        ],
      },
      {
        kind: "formula",
        text: "a^[1] = g(W^[1] x + b^[1])      a^[2] = g(W^[2] a^[1] + b^[2])",
        caption: "W is a matrix when a layer has several neurons: one row per neuron.",
      },
      {
        kind: "p",
        text: "Nothing flows backward here. Forward propagation is a fixed sequence of matrix products and activations, evaluated left to right, and it is what a trained network does at prediction time.",
      },
      {
        kind: "example",
        title: "Two layers, one example",
        steps: [
          "Input x = (1, 2). Layer 1 has two neurons, both with ReLU, and layer 2 has one neuron with a sigmoid.",
          "Neuron 1 of layer 1: weights (0.5, 0.5), bias 0, so z = 0.5 + 1 = 1.5, and ReLU gives 1.5.",
          "Neuron 2 of layer 1: weights (-1, 2), bias -1, so z = -1 + 4 - 1 = 2, and ReLU gives 2.",
          "Layer 2 reads (1.5, 2): weights (1, -0.5), bias 0, so z = 1.5 - 1 = 0.5, and the sigmoid gives 0.62.",
        ],
        result: "The prediction is 0.62. Every number in the middle was computed, used once, and discarded, which is why the intermediates are called hidden.",
      },
      { kind: "h", text: "Why the intermediates help" },
      {
        kind: "p",
        text: "The power comes from what a hidden neuron can represent. A neuron in layer 2 sees combinations of layer 1's outputs, so it can respond to patterns that no single neuron in layer 1 could detect.",
      },
      {
        kind: "p",
        text: "In an image, early neurons respond to edges, later ones to corners and textures, later still to whole shapes. Nobody writes those rules. Training finds weights that make the intermediate quantities useful for the final prediction.",
      },
      {
        kind: "caveat",
        title: "Hidden units are not automatically meaningful",
        text: "It is tempting to read a hidden neuron's output as a named concept, and sometimes the first layer does learn something edge-like. Often it does not, and the same prediction can be produced by many different weight settings with completely different intermediate features. Interpretability is a research problem, not a property you get for free by adding a layer.",
      },
      {
        kind: "p",
        text: "One question is left hanging: why does any of this need a nonlinear activation at all? That is the next unit, and the answer is the reason deep networks work.",
      },
    ],
    quiz: [
      {
        id: "q1",
        prompt: "What does the input layer do?",
        options: [
          { id: "a", text: "It holds the features and computes nothing.", correct: true, why: "It is the data itself. The first computation happens in the first hidden layer." },
          { id: "b", text: "It applies the sigmoid to the inputs.", correct: false, why: "Activations belong to the neurons in the layers that compute." },
          { id: "c", text: "It produces the prediction.", correct: false, why: "That is the output layer's job." },
          { id: "d", text: "It stores the labels.", correct: false, why: "Labels are used by the cost during training, not by the forward pass." },
        ],
      },
      {
        id: "q2",
        prompt: "In forward propagation, what does layer 2 read as its input?",
        options: [
          { id: "a", text: "The original feature vector.", correct: false, why: "Only the first hidden layer reads the raw features." },
          { id: "b", text: "The activations produced by layer 1.", correct: true, why: "Each layer's outputs become the next layer's inputs." },
          { id: "c", text: "The labels.", correct: false, why: "Labels are not inputs to the network." },
          { id: "d", text: "The weights of layer 1.", correct: false, why: "Weights belong to the neurons, not to the data flow." },
        ],
      },
      {
        id: "q3",
        prompt: "Why are intermediate activations called hidden?",
        options: [
          { id: "a", text: "Because they are computed and used internally, never shown as the answer.", correct: true, why: "They are neither the input nor the prediction, so they are not visible in the data or the output." },
          { id: "b", text: "Because they are encrypted.", correct: false, why: "Nothing is encrypted; they are ordinary numbers." },
          { id: "c", text: "Because they cannot be inspected at all.", correct: false, why: "They can be inspected. They just are not part of the task's input or output." },
          { id: "d", text: "Because they are random.", correct: false, why: "They are determined by the weights and the input." },
        ],
      },
      {
        id: "q4",
        prompt: "What makes a deep network able to represent patterns a single neuron cannot?",
        options: [
          { id: "a", text: "Each layer builds on the previous layer's outputs, so later neurons see combinations of earlier features.", correct: true, why: "Composition is the source of the extra capacity, and it requires nonlinear activations to be real." },
          { id: "b", text: "It has more bias terms.", correct: false, why: "Bias count is a side effect of neuron count, not the source of the power." },
          { id: "c", text: "It uses a different cost function.", correct: false, why: "The cost is the same idea as course 1." },
          { id: "d", text: "It trains for longer.", correct: false, why: "Training time does not change what the model can represent." },
        ],
      },
      {
        id: "q5",
        prompt: "A hidden neuron outputs 1.5 for one example. What can you safely conclude?",
        options: [
          { id: "a", text: "It has detected a specific named concept.", correct: false, why: "Sometimes early layers learn recognizable features, but you cannot assume a name for an arbitrary unit." },
          { id: "b", text: "It is one intermediate number the next layer will combine with others.", correct: true, why: "That is all a hidden activation is: an intermediate quantity in the computation." },
          { id: "c", text: "The prediction is 1.5.", correct: false, why: "The prediction comes from the output layer." },
          { id: "d", text: "The example is positive.", correct: false, why: "The label is decided by the output layer, not by a hidden unit." },
        ],
      },
    ],
    source: { label: "Watch the week on Coursera", url: C2 },
  },

  {
    id: "c2w1u3",
    title: "Why the activation has to bend",
    kicker: "Course 2, Week 1, Unit 3",
    minutes: 5,
    summary: "Stack layers without a nonlinearity and the whole network collapses into one linear model. One bend per layer is what prevents that.",
    covers: [
      "The collapse of a stack of linear layers",
      "The algebra that proves it",
      "ReLU, sigmoid and linear activations",
      "Which activation belongs in which layer",
    ],
    blocks: [
      {
        kind: "lead",
        text: "A hundred linear layers are exactly as powerful as one. Without a nonlinear activation, stacking does nothing at all, and the proof is two lines of algebra.",
      },
      {
        kind: "analogy",
        text: "Two straight ramps stacked end to end are still a straight ramp, just with a different slope. Bend one of them and the path can curve. The activation is the bend.",
      },
      { kind: "h", text: "The collapse, in two steps" },
      {
        kind: "p",
        text: "Take two layers with no activation. The first gives a^[1] = W^[1] x + b^[1], and the second gives a^[2] = W^[2] a^[1] + b^[2].",
      },
      {
        kind: "p",
        text: "Substitute the first into the second: a^[2] = W^[2] W^[1] x + W^[2] b^[1] + b^[2]. That is a single linear map with weight matrix W^[2] W^[1] and a single bias.",
      },
      {
        kind: "p",
        text: "Nothing was gained. However many layers you stack, the result is one weighted sum, which is the model from course 1.",
      },
      {
        kind: "p",
        text: "Put a nonlinear g between them and the substitution fails, because g does not distribute over the product. That failure is the entire source of depth's power.",
      },
      { kind: "h", text: "The activations worth knowing" },
      {
        kind: "table",
        head: ["Activation", "Formula", "Typical use"],
        rows: [
          ["Linear", "g(z) = z", "regression output layer"],
          ["Sigmoid", "1 / (1 + e to the -z)", "binary classification output"],
          ["ReLU", "max(0, z)", "hidden layers, the default"],
          ["Softmax", "normalized exponentials", "multiclass output, next week"],
        ],
      },
      {
        kind: "figure",
        fig: "sigmoid",
        caption:
          "The sigmoid squashes every input into a narrow band and flattens at both ends. ReLU keeps the positive side straight, which is why it trains faster in deep networks.",
      },
      {
        kind: "example",
        title: "What a bend buys",
        steps: [
          "One linear layer predicts a straight relationship. It cannot represent a U shape.",
          "One hidden layer with ReLU and two neurons can: each neuron contributes a straight piece, and their weighted sum bends at the point where one of them switches on.",
          "With more neurons the number of bend points grows, and the piecewise approximation gets smoother.",
          "The output layer just adds up those pieces, so the curve is built entirely out of straight segments.",
        ],
        result: "Enough ReLU units can approximate almost any smooth function to any accuracy you like. That is why the activation choice matters more than the number of layers in many practical problems.",
      },
      {
        kind: "caveat",
        title: "The sigmoid has a cost in deep networks",
        text: "The sigmoid flattens at both ends, and where it is flat its derivative is near zero. In a deep network, gradients multiply through many layers, so a product of near-zero slopes makes learning in the early layers extremely slow. ReLU keeps a slope of exactly 1 for every positive input, which is why it became the default for hidden layers. Sigmoid is still right for the output layer of a binary classifier, where a probability between 0 and 1 is what you want.",
      },
      {
        kind: "p",
        text: "So the rule of thumb for this course: nonlinear in the hidden layers, and the activation in the output layer chosen to match the kind of answer you need.",
      },
    ],
    quiz: [
      {
        id: "q1",
        prompt: "What happens if you stack ten layers with no activation function?",
        options: [
          { id: "a", text: "The network is equivalent to a single linear layer.", correct: true, why: "The products of the weight matrices collapse into one matrix, so depth adds nothing." },
          { id: "b", text: "It becomes ten times more powerful.", correct: false, why: "Power comes from nonlinearity, not from counting layers." },
          { id: "c", text: "It cannot be trained.", correct: false, why: "It can be trained; it just represents a linear model." },
          { id: "d", text: "The bias terms disappear.", correct: false, why: "They combine into one bias instead." },
        ],
      },
      {
        id: "q2",
        prompt: "Which activation is the usual default for hidden layers in this course?",
        options: [
          { id: "a", text: "ReLU.", correct: true, why: "It keeps a gradient of 1 for positive inputs, so deep stacks train faster than with sigmoid." },
          { id: "b", text: "Sigmoid.", correct: false, why: "It is used at the output for binary classification, and it slows deep training." },
          { id: "c", text: "Linear.", correct: false, why: "Linear hidden layers collapse the network back to one linear map." },
          { id: "d", text: "Softmax.", correct: false, why: "That is for multiclass outputs." },
        ],
      },
      {
        id: "q3",
        prompt: "For a regression output that should predict a price, which output activation fits?",
        options: [
          { id: "a", text: "Linear, so the prediction is not squeezed into a fixed range.", correct: true, why: "A price can be any positive number, and a sigmoid would cap it at 1." },
          { id: "b", text: "Sigmoid, to keep it between 0 and 1.", correct: false, why: "That would restrict the prediction to a probability-like range." },
          { id: "c", text: "ReLU, to keep it positive.", correct: false, why: "It is used for hidden layers; on the output it would forbid negative targets." },
          { id: "d", text: "Softmax, to normalize it.", correct: false, why: "Softmax turns a vector into a distribution over classes." },
        ],
      },
      {
        id: "q4",
        prompt: "Why does the sigmoid slow down learning in deep networks?",
        options: [
          { id: "a", text: "Its derivative is near zero where it flattens, and those small slopes multiply through the layers.", correct: true, why: "A long product of small numbers makes the gradient in early layers vanish." },
          { id: "b", text: "It requires more memory.", correct: false, why: "Memory is not the limiting factor here." },
          { id: "c", text: "It cannot be differentiated.", correct: false, why: "It has a clean derivative; the problem is its size." },
          { id: "d", text: "It makes the cost non-convex.", correct: false, why: "Neural network costs are non-convex regardless of the activation." },
        ],
      },
      {
        id: "q5",
        prompt: "What does one hidden layer with several ReLU units actually build?",
        options: [
          { id: "a", text: "A piecewise linear function, with a bend wherever a unit switches on.", correct: true, why: "Each unit contributes a straight piece, and their weighted sum bends where the pieces change." },
          { id: "b", text: "A single straight line.", correct: false, why: "That is what you get with a linear activation." },
          { id: "c", text: "A perfect circle.", correct: false, why: "It approximates curves with straight pieces rather than producing them exactly." },
          { id: "d", text: "A probability distribution over classes.", correct: false, why: "That is the output layer's job, with softmax." },
        ],
      },
    ],
    source: { label: "Watch the week on Coursera", url: C2 },
  },

  {
    id: "c2w1u4",
    title: "Matrix multiplication, and why it is the whole game",
    kicker: "Course 2, Week 1, Unit 4",
    minutes: 6,
    summary: "One layer applied to a batch of examples is a single matrix product. Getting the shapes right is most of the work.",
    covers: [
      "A layer as a weight matrix",
      "Applying a layer to all examples at once",
      "Shape rules and the mistakes they catch",
      "Why this is what makes networks practical",
    ],
    blocks: [
      {
        kind: "lead",
        text: "A layer with three neurons is three weighted sums. Written as a matrix, it is one multiplication, and that single change is what makes a network trainable on real data.",
      },
      {
        kind: "analogy",
        text: "A payroll clerk adding up each employee's pay by hand is a loop. A spreadsheet with one formula filled down the column is a matrix product. Same arithmetic, and the second one finishes before the first has started.",
      },
      {
        kind: "p",
        text: "Put each neuron's weights in a row. A layer with three neurons and four inputs becomes a 3 by 4 matrix. Multiplying it by a 4 by 1 input vector gives three numbers, one per neuron.",
      },
      {
        kind: "formula",
        text: "a = g(W x + b), with W of shape (neurons in this layer) by (inputs to this layer)",
        caption: "The bias b has one entry per neuron, and it is added to every column when x holds many examples.",
      },
      { kind: "h", text: "All the examples at once" },
      {
        kind: "p",
        text: "Stack the m training examples as rows of a matrix X, of shape m by n. Then X W-transpose is m by (neurons), with every example's activations computed in one call.",
      },
      {
        kind: "example",
        title: "Shapes that check themselves",
        steps: [
          "X is 100 by 4: a hundred examples, four features each.",
          "The first layer has 3 neurons, so W1 is 3 by 4, and W1-transpose is 4 by 3.",
          "X times W1-transpose is 100 by 3. A hundred examples, three hidden activations each. The inner dimensions matched.",
          "Add b1, which is 3 numbers, to all hundred rows. Then apply the activation elementwise.",
        ],
        result: "If the inner dimensions do not match, the multiplication does not exist. Shape errors catch most wiring mistakes before any training runs.",
      },
      {
        kind: "p",
        text: "This is why course 1 spent a unit on vectorization. Every layer in every network is that same idea, repeated: multiply a batch by a matrix, add a bias, apply a nonlinearity.",
      },
      {
        kind: "caveat",
        title: "The math is easy, the shapes are where you lose a day",
        text: "Nearly every bug in a first neural network implementation is a shape bug: a matrix transposed, a bias broadcast along the wrong axis, or examples stacked as columns instead of rows. A single mismatched dimension can produce a network that trains without error and learns nothing, because the broadcasting silently stretched a vector in a way you did not intend. Print shapes at every layer before you trust any loss curve.",
      },
      {
        kind: "p",
        text: "With matrices in place, a network's forward pass is a short sequence of library calls, and the library is what makes a million-parameter model feasible on a laptop.",
      },
    ],
    quiz: [
      {
        id: "q1",
        prompt: "A layer has 3 neurons and reads 4 inputs. What is the shape of its weight matrix W?",
        options: [
          { id: "a", text: "3 by 4", correct: true, why: "One row per neuron, one column per input." },
          { id: "b", text: "4 by 3", correct: false, why: "That is the transpose, which is what you multiply X by." },
          { id: "c", text: "3 by 3", correct: false, why: "That would be the case only if inputs and neurons happened to match." },
          { id: "d", text: "4 by 4", correct: false, why: "The number of neurons has to appear." },
        ],
      },
      {
        id: "q2",
        prompt: "X is 100 by 4 and W1-transpose is 4 by 3. What is the result of X times W1-transpose?",
        options: [
          { id: "a", text: "100 by 3", correct: true, why: "The inner dimensions of 4 cancel, leaving 100 rows and 3 columns." },
          { id: "b", text: "4 by 4", correct: false, why: "The outer dimensions are 100 and 3, not 4 and 4." },
          { id: "c", text: "100 by 4", correct: false, why: "The 4 is summed over in the product." },
          { id: "d", text: "The product is undefined.", correct: false, why: "The inner dimensions both equal 4, so it is defined." },
        ],
      },
      {
        id: "q3",
        prompt: "Why does representing a layer as a matrix matter in practice?",
        options: [
          { id: "a", text: "Because one call computes every example at once, in optimized compiled code.", correct: true, why: "This is vectorization again, applied to the whole batch." },
          { id: "b", text: "Because matrices are easier to read.", correct: false, why: "Readability is not the reason; speed is." },
          { id: "c", text: "Because it changes the model's capacity.", correct: false, why: "It computes the same function faster." },
          { id: "d", text: "Because it removes the need for a bias.", correct: false, why: "The bias is still added after the product." },
        ],
      },
      {
        id: "q4",
        prompt: "A model trains without errors but the loss barely moves. Where should you look first?",
        options: [
          { id: "a", text: "The shapes and the broadcasting of the bias.", correct: true, why: "Silent broadcasting mistakes produce a network that runs and learns nothing." },
          { id: "b", text: "The number of examples.", correct: false, why: "Data size affects learning speed, not correctness of the wiring." },
          { id: "c", text: "The choice of activation in the output layer.", correct: false, why: "That matters, but shapes are the more common silent failure." },
          { id: "d", text: "The learning rate alone.", correct: false, why: "Check the shapes before tuning." },
        ],
      },
      {
        id: "q5",
        prompt: "What does the bias b add after the matrix product?",
        options: [
          { id: "a", text: "One number per neuron, the same for every example in the batch.", correct: true, why: "It shifts each neuron's output by a constant, broadcast across the examples." },
          { id: "b", text: "One number per example.", correct: false, why: "The bias belongs to the neuron, not to the example." },
          { id: "c", text: "One number per input feature.", correct: false, why: "That would be part of the weight matrix's job." },
          { id: "d", text: "Nothing, since matrices already include it.", correct: false, why: "The product is purely linear in the inputs; the bias is separate." },
        ],
      },
    ],
    source: { label: "Watch the week on Coursera", url: C2 },
  },
];
