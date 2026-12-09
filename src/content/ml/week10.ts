import type { Unit } from "../types";

const C3 =
  "https://www.coursera.org/learn/unsupervised-learning-recommenders-reinforcement-learning";

const week10Base: Unit[] = [
  {
    id: "c3w3u1",
    title: "Learning from a reward, not an answer",
    kicker: "Course 3, Week 3, Unit 1",
    minutes: 5,
    summary: "Nobody says what the right move was. The only feedback is a number, arriving after the fact, that says how the whole sequence went.",
    covers: [
      "What reinforcement learning is, and where it is used",
      "The agent, the environment, and the loop between them",
      "Why credit assignment is the hard part",
      "How this differs from everything earlier in the course",
    ],
    blocks: [
      {
        kind: "lead",
        text: "In supervised learning each example comes with its answer. In reinforcement learning the agent acts, the world responds with a reward, and the agent has to work out which of its earlier actions earned it.",
      },
      {
        kind: "analogy",
        text: "Teaching a dog a trick without a clicker. You cannot point at the exact muscle that was right. You can only say good dog at the end and let it work out which part of what it did was the good part.",
      },
      {
        kind: "figure",
        fig: "rl-loop",
        caption: "The agent picks an action, the environment returns a new state and a reward, and the agent picks again. Everything learned comes from this loop.",
      },
      {
        kind: "p",
        text: "The applications in the course are a walking robot, a factory scheduling chips, financial trading, and a helicopter doing stunts. The common shape is a sequence of decisions where a good early move may only pay off much later.",
      },
      { kind: "h", text: "Why it is hard" },
      {
        kind: "p",
        text: "The reward is delayed and it is aggregate. If a robot falls over after twelve steps, which of the twelve was wrong? That question is called credit assignment, and every method in this week is a different answer to it.",
      },
      {
        kind: "p",
        text: "The second difficulty is that the agent's own choices decide what it gets to learn from. A policy that never tries a door never learns what is behind it.",
      },
      {
        kind: "caveat",
        title: "A reward is a proxy for what you actually want",
        text: "The agent optimizes the number you wrote down, exactly and without judgment. A boat-racing agent given a reward for collecting power-ups may learn to circle them instead of finishing the race. This is not a malfunction; it is the reward doing precisely what it says. Designing a reward that cannot be gamed is the hardest part of applying reinforcement learning, and it is where most failures in practice begin.",
      },
      {
        kind: "p",
        text: "The rest of the week builds the vocabulary precisely: return, then the Markov decision process, then the value function, then one working algorithm.",
      },
    ],
    quiz: [
      {
        id: "q1",
        prompt: "What feedback does a reinforcement learning agent get?",
        options: [
          { id: "a", text: "A reward signal, often delayed, not a label for each action.", correct: true, why: "That delay is what makes credit assignment the central problem." },
          { id: "b", text: "The correct action at every step.", correct: false, why: "That would be supervised learning." },
          { id: "c", text: "A gradient from a human.", correct: false, why: "No human supplies gradients." },
          { id: "d", text: "The full future state of the world.", correct: false, why: "The agent sees only what the environment returns." },
        ],
      },
      {
        id: "q2",
        prompt: "What is credit assignment?",
        options: [
          { id: "a", text: "Working out which earlier actions deserve blame or credit for a reward.", correct: true, why: "A late aggregate reward does not say which step mattered." },
          { id: "b", text: "Assigning labels to training examples.", correct: false, why: "That is supervised data preparation." },
          { id: "c", text: "Distributing computation across machines.", correct: false, why: "Unrelated to the learning problem." },
          { id: "d", text: "Splitting a reward among several agents.", correct: false, why: "That is one case, not the general problem." },
        ],
      },
      {
        id: "q3",
        prompt: "Why is the agent's own policy part of what makes learning hard?",
        options: [
          { id: "a", text: "Because it decides which situations the agent ever experiences and can learn from.", correct: true, why: "Untried actions stay unknown, which is why exploration is needed." },
          { id: "b", text: "Because it changes the reward function.", correct: false, why: "The reward belongs to the environment." },
          { id: "c", text: "Because it must be differentiable.", correct: false, why: "Q-learning needs no gradients." },
          { id: "d", text: "Because it is given in advance.", correct: false, why: "It is what the agent is trying to find." },
        ],
      },
      {
        id: "q4",
        prompt: "An agent rewarded for collecting power-ups learns to circle them and never finishes the race. What is the cause?",
        options: [
          { id: "a", text: "The reward measured the wrong thing, and the agent optimized it exactly.", correct: true, why: "This is reward specification, not a learning bug." },
          { id: "b", text: "The learning rate was too low.", correct: false, why: "It learned the wrong objective very well." },
          { id: "c", text: "The discount factor was too high.", correct: false, why: "Changing gamma would not change what is being maximized." },
          { id: "d", text: "The state space was too large.", correct: false, why: "Size is not the issue here." },
        ],
      },
      {
        id: "q5",
        prompt: "Which problem is a natural fit for reinforcement learning?",
        options: [
          { id: "a", text: "Controlling a robot leg so it walks, where only a fall or a step forward is observable.", correct: true, why: "Sequential decisions with delayed feedback are the setting." },
          { id: "b", text: "Classifying emails as spam.", correct: false, why: "Each email has a label, so it is supervised." },
          { id: "c", text: "Grouping customers into segments.", correct: false, why: "That is clustering, with no reward." },
          { id: "d", text: "Predicting a house price.", correct: false, why: "That is regression." },
        ],
      },
    ],
    source: { label: "Watch the week on Coursera", url: C3 },
  },

  {
    id: "c3w3u2",
    title: "The return and the discount factor",
    kicker: "Course 3, Week 3, Unit 2",
    minutes: 5,
    summary: "Rewards arrive over time, so they need adding up. One number, gamma, decides how much the future counts.",
    covers: [
      "The discounted return",
      "What gamma does to the arithmetic",
      "Reading gamma as patience",
      "Why a discount is needed at all",
    ],
    blocks: [
      {
        kind: "lead",
        text: "The thing an agent maximizes is not this step's reward. It is the sum of all future rewards, with each one shrunk a little for arriving later.",
      },
      {
        kind: "formula",
        text: "return = R_0 + gamma * R_1 + gamma^2 * R_2 + gamma^3 * R_3 + ...",
        caption: "R_t is the reward received t steps from now, and 0 < gamma < 1 is the discount factor.",
      },
      {
        kind: "analogy",
        text: "Money in the future is worth less than money now, partly because you might not be around to collect it. Gamma is that discount rate, applied to every step instead of every year.",
      },
      { kind: "h", text: "The arithmetic" },
      {
        kind: "example",
        title: "A reward of 1 every step, forever",
        steps: [
          "With gamma 0.9 the return is 1 + 0.9 + 0.81 + 0.729 and so on, which sums to 1 / (1 - 0.9) = 10.",
          "With gamma 0.5 the same stream sums to 1 / (1 - 0.5) = 2.",
          "With gamma 0.99 it sums to 100.",
          "Same rewards, three very different totals, purely from how much the future is discounted.",
        ],
        result: "A reward of 1 arriving now is worth 1. The same reward arriving one step later is worth gamma, which at 0.9 is 0.9.",
      },
      {
        kind: "p",
        text: "So gamma close to 1 makes the agent patient: a large reward ten steps away still counts. Gamma small makes it impatient: only the next few steps matter.",
      },
      {
        kind: "p",
        text: "The discount also makes the sum finite. With gamma below 1 the infinite series converges, so an agent that keeps collecting a reward forever still has a bounded return, which is what makes the numbers comparable.",
      },
      {
        kind: "caveat",
        title: "The discount is a modeling choice with consequences",
        text: "Gamma is not a free parameter to tune for accuracy. It encodes how much the future matters, and the agent will behave accordingly. Set it too low and a factory scheduler will happily exhaust a machine today for a small gain, because the wear that shows up in a hundred steps is worth almost nothing at that discount. Set it too high and learning becomes noisy, because the agent is chasing rewards far beyond the horizon it can actually estimate. In safety-relevant settings, gamma is a statement about acceptable trade-offs between now and later.",
      },
      {
        kind: "p",
        text: "With a way to score a sequence, the next question is what the agent needs to know at each moment to choose well.",
      },
    ],
    quiz: [
      {
        id: "q1",
        prompt: "What does the return add up?",
        options: [
          { id: "a", text: "Future rewards, each discounted by gamma per step.", correct: true, why: "Later rewards count less, by a factor of gamma for each step of delay." },
          { id: "b", text: "Only the next reward.", correct: false, why: "That is the immediate reward, not the return." },
          { id: "c", text: "Past rewards.", correct: false, why: "The return looks forward from the current step." },
          { id: "d", text: "The rewards of all agents combined.", correct: false, why: "The return belongs to one trajectory." },
        ],
      },
      {
        id: "q2",
        prompt: "A reward of 1 arrives every step forever. What is the return at gamma 0.9?",
        options: [
          { id: "a", text: "10", correct: true, why: "The geometric series 1/(1 - gamma) gives 10." },
          { id: "b", text: "1", correct: false, why: "That ignores every future reward." },
          { id: "c", text: "0.9", correct: false, why: "That is the value of the second reward alone." },
          { id: "d", text: "Infinite", correct: false, why: "The discount makes the series converge." },
        ],
      },
      {
        id: "q3",
        prompt: "What does a small gamma mean for the agent's behavior?",
        options: [
          { id: "a", text: "It is impatient: only rewards in the next few steps matter much.", correct: true, why: "Distant rewards are discounted to nearly nothing." },
          { id: "b", text: "It is patient and plans far ahead.", correct: false, why: "That is gamma close to 1." },
          { id: "c", text: "It ignores rewards entirely.", correct: false, why: "Immediate rewards still count fully." },
          { id: "d", text: "It learns faster.", correct: false, why: "Speed of learning is governed by other settings." },
        ],
      },
      {
        id: "q4",
        prompt: "Why is a discount below 1 needed at all?",
        options: [
          { id: "a", text: "Because it makes the sum over an endless future finite and comparable.", correct: true, why: "Without it, a stream that never ends would have an infinite return." },
          { id: "b", text: "Because rewards must be between 0 and 1.", correct: false, why: "Rewards can be any real number." },
          { id: "c", text: "Because the state space is discrete.", correct: false, why: "The discount is unrelated to state representation." },
          { id: "d", text: "Because gamma is a learning rate.", correct: false, why: "It is a separate parameter with a different meaning." },
        ],
      },
      {
        id: "q5",
        prompt: "A scheduler with gamma 0.2 exhausts a machine today for a small gain. What explains it?",
        options: [
          { id: "a", text: "The future cost is discounted to almost nothing, so it does not enter the decision.", correct: true, why: "Gamma encodes the now-versus-later trade-off, and this one is set badly for the task." },
          { id: "b", text: "The reward function is undefined.", correct: false, why: "It is defined and being maximized." },
          { id: "c", text: "The state space is too large.", correct: false, why: "Size is not the cause." },
          { id: "d", text: "Exploration is too high.", correct: false, why: "Exploration affects what is tried, not the valuation." },
        ],
      },
    ],
    source: { label: "Watch the week on Coursera", url: C3 },
  },

  {
    id: "c3w3u3",
    title: "Markov decision processes",
    kicker: "Course 3, Week 3, Unit 3",
    minutes: 5,
    summary: "States, actions, rewards and a rule for what happens next. Write those four things down and the problem is fully specified.",
    covers: [
      "The four ingredients of an MDP",
      "The Markov assumption, stated plainly",
      "What a policy is",
      "Where the randomness lives",
    ],
    blocks: [
      {
        kind: "lead",
        text: "An MDP is the formal description of the world the agent acts in. It is small enough to write on one line and complete enough to define the whole problem.",
      },
      {
        kind: "list",
        items: [
          "States: everything that matters about the current situation, such as the robot's position and velocity.",
          "Actions: what the agent can do from a state, such as which of four thrusters to fire.",
          "Rewards: the number received for being in a state or making a transition, such as plus one for moving forward.",
          "Next state: what state follows from the current state and action, which may be uncertain.",
        ],
      },
      {
        kind: "analogy",
        text: "A board game with a rulebook. The position of the pieces is the state, the legal moves are the actions, and the rulebook says what the board looks like after a move. The reward is whatever the game pays out for the position you reach.",
      },
      { kind: "h", text: "The Markov assumption" },
      {
        kind: "p",
        text: "The next state depends only on the current state and the action, not on the whole history that led there. That is what makes the problem tractable: the state has to be a complete summary of the present.",
      },
      {
        kind: "p",
        text: "If the state is missing something that matters, the assumption breaks. A robot that knows its position but not its speed cannot predict where it will be next, so speed belongs in the state.",
      },
      {
        kind: "p",
        text: "A policy is the agent's rule for choosing an action in each state, written pi(s). Reinforcement learning is the search for the policy that maximizes the return.",
      },
      {
        kind: "caveat",
        title: "Where the randomness comes from",
        text: "Two different things can be uncertain, and they need different treatment. The environment can be stochastic, as when a robot's wheels slip, and the policy can be stochastic, as when the agent explores. The first is part of the problem and is handled by averaging over outcomes. The second is a choice the agent makes and is handled by gradually shifting toward actions that look better. Confusing them produces a policy that looks uncertain when it is only badly explored, or one that is greedy when it should hedge.",
      },
      {
        kind: "p",
        text: "With the world described this way, the next unit can ask the question that makes learning possible: how good is it to be in a given state?",
      },
    ],
    quiz: [
      {
        id: "q1",
        prompt: "Which four things define an MDP?",
        options: [
          { id: "a", text: "States, actions, rewards, and how the state changes.", correct: true, why: "Those four fully specify the problem." },
          { id: "b", text: "Features, labels, weights, and a loss.", correct: false, why: "That is supervised learning." },
          { id: "c", text: "Users, items, ratings, and features.", correct: false, why: "That is a recommender." },
          { id: "d", text: "Centroids, distances, and K.", correct: false, why: "That is k-means." },
        ],
      },
      {
        id: "q2",
        prompt: "What does the Markov assumption say?",
        options: [
          { id: "a", text: "The next state depends only on the current state and action.", correct: true, why: "The state must summarize everything that matters about the present." },
          { id: "b", text: "Rewards are always positive.", correct: false, why: "Rewards can be negative." },
          { id: "c", text: "The policy is fixed in advance.", correct: false, why: "The policy is what is being learned." },
          { id: "d", text: "Actions are chosen at random.", correct: false, why: "Randomness in the policy is a separate choice." },
        ],
      },
      {
        id: "q3",
        prompt: "A robot's state records position but not velocity, and its next position is unpredictable. What is wrong?",
        options: [
          { id: "a", text: "The state is not a complete summary, so the Markov assumption fails.", correct: true, why: "Velocity is needed to predict the next state, so it belongs in the state." },
          { id: "b", text: "The reward is too small.", correct: false, why: "Reward scale is unrelated." },
          { id: "c", text: "Gamma is too high.", correct: false, why: "The discount does not affect predictability." },
          { id: "d", text: "The action space is continuous.", correct: false, why: "Continuous actions are allowed." },
        ],
      },
      {
        id: "q4",
        prompt: "What is a policy?",
        options: [
          { id: "a", text: "A rule that picks an action for each state.", correct: true, why: "Learning means finding the policy with the highest return." },
          { id: "b", text: "The list of all rewards.", correct: false, why: "Rewards belong to the environment." },
          { id: "c", text: "The discount factor.", correct: false, why: "Gamma is one number that shapes the return." },
          { id: "d", text: "The set of reachable states.", correct: false, why: "That is part of the environment's description." },
        ],
      },
      {
        id: "q5",
        prompt: "What is the difference between a stochastic environment and a stochastic policy?",
        options: [
          { id: "a", text: "The first is uncertainty in the world; the second is deliberate randomness in the agent's choices, used for exploration.", correct: true, why: "One is part of the problem, the other is a learning strategy." },
          { id: "b", text: "They are the same thing.", correct: false, why: "They have different sources and different remedies." },
          { id: "c", text: "The first only occurs in games.", correct: false, why: "Robotics and scheduling both have it." },
          { id: "d", text: "The second only occurs with neural networks.", correct: false, why: "Tabular Q-learning uses it too." },
        ],
      },
    ],
    source: { label: "Watch the week on Coursera", url: C3 },
  },
];

const week10Extra: Unit[] = [
  {
    id: "c3w3u4",
    title: "The value of a state and an action",
    kicker: "Course 3, Week 3, Unit 4",
    minutes: 6,
    summary: "One function answers both questions at once: if I am here and do this, how much reward can I expect from now on?",
    covers: [
      "The state-action value function Q",
      "The optimal Q star and what it implies about the policy",
      "The Bellman equation, and why it must hold",
      "A worked example of propagating value backward",
    ],
    blocks: [
      {
        kind: "lead",
        text: "The agent needs to compare actions, so it needs a number for each one. Q of a state and an action is the return you can expect if you take that action and then behave well forever after.",
      },
      {
        kind: "formula",
        text: "Q(s, a) = the best possible return from taking action a in state s",
        caption: "Q star, written Q*, is the version under the best possible policy.",
      },
      {
        kind: "analogy",
        text: "A chess player glancing at a position and a candidate move. The number in their head is not what happens next; it is how the whole game is likely to go from there if they play it well.",
      },
      { kind: "h", text: "Why Q is enough" },
      {
        kind: "p",
        text: "If you knew Q* for every state and action, the policy would be trivial: in any state, take the action with the largest Q*. No search, no planning, one comparison per state.",
      },
      {
        kind: "p",
        text: "That is the reason Q is the object of interest. The learning problem becomes estimating a table of numbers, and the policy falls out of the table.",
      },
      { kind: "h", text: "The Bellman equation" },
      {
        kind: "formula",
        text: "Q(s, a) = R(s) + gamma * max over a' of Q(s', a')",
        caption: "The reward now, plus the discounted value of the best action available in the next state.",
      },
      {
        kind: "p",
        text: "This says the value of an action has two parts and nothing else: the reward it earns immediately, and the value of the position it puts you in. That recursion is what makes learning possible, because it defines each Q in terms of other Q values.",
      },
      {
        kind: "example",
        title: "Value flowing backward from a terminal reward",
        steps: [
          "A robot gets a reward of 100 when it reaches the goal, and 0 everywhere else. Gamma is 0.9.",
          "In the state one step from the goal, moving forward leads to the goal. Q of that move is 0 plus 0.9 times 100, which is 90.",
          "Two steps away, the move toward the goal leads to the state worth 90, so its Q is 0 plus 0.9 times 90, which is 81.",
          "Three steps away it is 72.9. The reward has propagated backward one step at a time.",
        ],
        result: "Nobody had to label the intermediate states. The recursion carried the value backward from the one place a reward was actually given.",
      },
      {
        kind: "caveat",
        title: "The maximum hides the risk",
        text: "The Bellman equation takes the max over next actions, so Q* describes the expected return under the best policy, not the safest one. If two actions have the same expected value but very different spread, Q cannot tell them apart, and the agent will treat a coin flip the same as a sure thing. In domains where a rare bad outcome matters, such as a robot near a person or a trading system, the value function needs to be paired with a separate safety constraint, or the reward itself must punish the variance.",
      },
    ],
    quiz: [
      {
        id: "q1",
        prompt: "What does Q(s, a) mean?",
        options: [
          { id: "a", text: "The return expected from taking action a in state s and then acting well afterward.", correct: true, why: "It values the action plus everything that follows it." },
          { id: "b", text: "The immediate reward for action a.", correct: false, why: "That is only the first term of the sum." },
          { id: "c", text: "The probability of reaching state s.", correct: false, why: "It is a return, not a probability." },
          { id: "d", text: "The number of times action a was tried.", correct: false, why: "Counts are part of some exploration schemes, not Q." },
        ],
      },
      {
        id: "q2",
        prompt: "If Q* were known everywhere, how would the agent choose an action?",
        options: [
          { id: "a", text: "Take the action with the largest Q* in the current state.", correct: true, why: "That single comparison is the optimal policy." },
          { id: "b", text: "Try every action in sequence.", correct: false, why: "No exploration is needed once the values are exact." },
          { id: "c", text: "Follow the average of all Q values.", correct: false, why: "Averaging would choose a worse action deliberately." },
          { id: "d", text: "Choose randomly.", correct: false, why: "That discards the information Q holds." },
        ],
      },
      {
        id: "q3",
        prompt: "A reward of 100 sits one step away and gamma is 0.9. What is Q for the move that reaches it?",
        options: [
          { id: "a", text: "90", correct: true, why: "Zero immediate reward plus 0.9 times 100." },
          { id: "b", text: "100", correct: false, why: "That ignores the discount for arriving one step later." },
          { id: "c", text: "10", correct: false, why: "That is 100 times 0.1." },
          { id: "d", text: "0", correct: false, why: "The reward is real and one step away." },
        ],
      },
      {
        id: "q4",
        prompt: "What does the Bellman equation express?",
        options: [
          { id: "a", text: "The value of an action is the immediate reward plus the discounted value of the best next action.", correct: true, why: "That recursion defines each value in terms of others." },
          { id: "b", text: "The value of an action is its immediate reward only.", correct: false, why: "That would be a myopic agent." },
          { id: "c", text: "The value is the average reward over all actions.", correct: false, why: "It uses the best next action, not the average." },
          { id: "d", text: "The value is the number of steps to the goal.", correct: false, why: "It is a return, not a distance." },
        ],
      },
      {
        id: "q5",
        prompt: "Two actions have equal Q values, one certain and one a coin flip between great and terrible. What does Q say?",
        options: [
          { id: "a", text: "Nothing about the difference; it only tracks expected return.", correct: true, why: "Risk is invisible to a value that only averages outcomes." },
          { id: "b", text: "Take the coin flip, since it might be great.", correct: false, why: "Q is indifferent between them." },
          { id: "c", text: "Take the certain one, since Q penalizes variance.", correct: false, why: "Q has no variance term." },
          { id: "d", text: "Q is undefined when outcomes vary.", correct: false, why: "It is defined as an expectation." },
        ],
      },
    ],
    source: { label: "Watch the week on Coursera", url: C3 },
  },

  {
    id: "c3w3u5",
    title: "Q-learning, step by step",
    kicker: "Course 3, Week 3, Unit 5",
    minutes: 6,
    summary: "The Bellman equation turns into an update rule. Take an action, compare what you expected with what you got, and nudge the number.",
    covers: [
      "Epsilon-greedy action selection",
      "The update rule, term by term",
      "A worked update with real numbers",
      "Why it converges, and what it needs to work",
    ],
    blocks: [
      {
        kind: "lead",
        text: "Q-learning needs no model of the world. It plays, observes what happened, and corrects its own estimate after every single step.",
      },
      {
        kind: "formula",
        text: "Q(s, a) <- Q(s, a) + alpha * ( R(s) + gamma * max over a' of Q(s', a') - Q(s, a) )",
        caption: "alpha is the learning rate, and the bracketed term is the surprise.",
      },
      {
        kind: "analogy",
        text: "Estimating how long a commute takes. You had a number in mind, today took longer, so you move your estimate part of the way toward today's result. One bad day does not overwrite years of experience, because you only move a fraction of the distance.",
      },
      { kind: "h", text: "Choosing actions while learning" },
      {
        kind: "p",
        text: "The agent cannot only take its best known action, because then it never discovers anything better. Epsilon-greedy handles this with one number: with probability epsilon pick a random action, otherwise pick the one with the highest Q.",
      },
      {
        kind: "p",
        text: "Starting with a larger epsilon and reducing it over time is common: explore widely early, exploit what has been learned later.",
      },
      {
        kind: "example",
        title: "One update, with numbers",
        steps: [
          "The agent is in state s and takes action a. The current estimate is Q(s, a) = 2.0.",
          "The step earns a reward of 1, and lands in a state whose best known value is 3.0. Gamma is 0.9.",
          "The target is 1 + 0.9 times 3.0, which is 3.7. The old estimate was 2.0, so the surprise is 1.7.",
          "With alpha 0.5, the update adds half of 1.7, which is 0.85. The new estimate is 2.85.",
        ],
        result: "Nothing was replaced outright. The estimate moved halfway toward the target, which is why a single unusual step does not destroy what was already learned.",
      },
      {
        kind: "steps",
        items: [
          { label: "Initialize", text: "Set every Q value to a small random number or zero." },
          { label: "Act", text: "In the current state, choose an action with epsilon-greedy." },
          { label: "Observe", text: "Record the reward and the next state." },
          { label: "Update", text: "Move Q for that pair toward the reward plus the discounted best value of the next state." },
          { label: "Repeat", text: "Continue for many episodes, letting epsilon shrink over time." },
        ],
      },
      {
        kind: "caveat",
        title: "The guarantees depend on conditions you must actually meet",
        text: "Q-learning converges to the optimal values only if every state and action pair is visited infinitely often and the learning rate shrinks in a suitable way. Neither holds exactly in practice. A frozen epsilon means exploration never fully stops, a fixed alpha means the estimates keep moving, and a state space too large to enumerate means many pairs are never tried at all. In practice you stop when performance on held-out episodes stops improving, and you should expect a good policy rather than an optimal one.",
      },
    ],
    quiz: [
      {
        id: "q1",
        prompt: "What does epsilon-greedy do?",
        options: [
          { id: "a", text: "Takes a random action with probability epsilon, otherwise the best known action.", correct: true, why: "That balances exploring unknown actions against exploiting what is known." },
          { id: "b", text: "Always takes the best known action.", correct: false, why: "That is greedy, and it stops learning about alternatives." },
          { id: "c", text: "Always takes a random action.", correct: false, why: "That never uses what has been learned." },
          { id: "d", text: "Averages all Q values.", correct: false, why: "No averaging is involved." },
        ],
      },
      {
        id: "q2",
        prompt: "Q is 2.0, reward is 1, the best next value is 3.0, gamma is 0.9, alpha is 0.5. What is the new Q?",
        options: [
          { id: "a", text: "2.85", correct: true, why: "Target 3.7, surprise 1.7, half of it added to 2.0." },
          { id: "b", text: "3.7", correct: false, why: "That is the target, which is where Q would go only at alpha 1." },
          { id: "c", text: "2.0", correct: false, why: "That would mean no update at all." },
          { id: "d", text: "1.7", correct: false, why: "That is the surprise, not the new estimate." },
        ],
      },
      {
        id: "q3",
        prompt: "What does the bracketed term in the update represent?",
        options: [
          { id: "a", text: "The difference between the target and the current estimate: the surprise.", correct: true, why: "The update moves the estimate toward the target by a fraction of that gap." },
          { id: "b", text: "The number of times the action was taken.", correct: false, why: "Counts are not in this rule." },
          { id: "c", text: "The reward alone.", correct: false, why: "The reward is only part of the target." },
          { id: "d", text: "The learning rate.", correct: false, why: "Alpha multiplies the term." },
        ],
      },
      {
        id: "q4",
        prompt: "Why does the update use a fraction of the surprise rather than replacing the estimate?",
        options: [
          { id: "a", text: "Because a single step is noisy, and moving partway keeps earlier evidence.", correct: true, why: "Averaging over many noisy samples is what makes the estimate settle." },
          { id: "b", text: "Because the surprise is always negative.", correct: false, why: "It can have either sign." },
          { id: "c", text: "Because Q must stay between 0 and 1.", correct: false, why: "Q can take any real value." },
          { id: "d", text: "Because alpha is fixed by the environment.", correct: false, why: "Alpha is chosen by the designer." },
        ],
      },
      {
        id: "q5",
        prompt: "What does Q-learning need in order to converge in theory?",
        options: [
          { id: "a", text: "Every state-action pair visited infinitely often, with a learning rate that shrinks appropriately.", correct: true, why: "Those conditions are rarely met exactly, which is why practice stops at good enough." },
          { id: "b", text: "A differentiable policy.", correct: false, why: "Tabular Q-learning has no gradients." },
          { id: "c", text: "A known model of the environment.", correct: false, why: "It is model-free." },
          { id: "d", text: "A discount factor of exactly 1.", correct: false, why: "Gamma must be below 1 for the return to be bounded." },
        ],
      },
    ],
    source: { label: "Watch the week on Coursera", url: C3 },
  },

  {
    id: "c3w3u6",
    title: "Continuous states, and the real cost of RL",
    kicker: "Course 3, Week 3, Unit 6",
    minutes: 6,
    summary: "A table of Q values works for a grid. For a lander with eight continuous readings it does not, and that is where neural networks come back in.",
    covers: [
      "Why a table cannot cover a continuous state space",
      "Discretization and its cost",
      "Learning Q with a neural network",
      "The practical costs and risks of reinforcement learning",
    ],
    blocks: [
      {
        kind: "lead",
        text: "Q-learning as described keeps one number per state and action. That works for a lunar lander with three discrete actions only if the states can be listed, and they cannot.",
      },
      {
        kind: "p",
        text: "The lander's state is eight numbers: horizontal position, height, horizontal speed, vertical speed, angle, angular speed, and whether each leg is touching the ground. Every one of them is continuous.",
      },
      {
        kind: "p",
        text: "Cut each of the eight into ten bins and you have ten to the eighth states, a hundred million, most of which the agent will never visit. A table that size cannot be filled by experience.",
      },
      {
        kind: "analogy",
        text: "A map printed at street level for a whole country. The detail that makes it useful is exactly what makes it impossible to carry. You need something that generalizes between the places you have been.",
      },
      { kind: "h", text: "Learning the function instead of the table" },
      {
        kind: "p",
        text: "The fix is to train a neural network to output Q for a given state and action, so nearby states share what has been learned. Training uses the same Bellman idea: take a step, compute the target R plus gamma times the best next value, and fit the network toward that target.",
      },
      {
        kind: "p",
        text: "This is deep reinforcement learning, and the course's lunar lander assignment is exactly this setup: eight inputs, four actions, and a network trained on the transitions the agent experiences.",
      },
      {
        kind: "table",
        head: ["Cost", "What it means in practice"],
        rows: [
          ["Samples", "Millions of steps, often in simulation, before behavior is good"],
          ["Simulation gap", "A policy tuned in a simulator can fail on real hardware"],
          ["Reward design", "A wrong reward produces confident wrong behavior"],
          ["Exploration risk", "A learning agent tries things nobody would approve of"],
        ],
      },
      {
        kind: "caveat",
        title: "Reinforcement learning is the least forgiving method in this course",
        text: "Supervised learning fails by being inaccurate, and you find out on a test set. Reinforcement learning fails by acting, and it acts while it is still bad. That is tolerable in a game or a simulator and unacceptable on a robot near people or on a live trading account. Real deployments put a hard safety layer between the learned policy and the actuators, train mostly in simulation, and keep a fallback controller that takes over when the learned policy leaves a known safe envelope. Those layers are not part of the algorithm, and they are not optional.",
      },
      {
        kind: "p",
        text: "That completes the specialization: regression and classification, neural networks, the practice of getting a model to work, and then clustering, recommenders and reinforcement learning. The through line is the same in every week, a model, a cost, and a way to improve it.",
      },
    ],
    quiz: [
      {
        id: "q1",
        prompt: "Why can a Q table not be used for the lunar lander?",
        options: [
          { id: "a", text: "Its state is eight continuous numbers, so the number of states is far too large to enumerate.", correct: true, why: "Binning gives hundreds of millions of states that experience could never fill." },
          { id: "b", text: "Because it has more than two actions.", correct: false, why: "Four actions would be fine in a table." },
          { id: "c", text: "Because rewards are negative.", correct: false, why: "Negative rewards are allowed." },
          { id: "d", text: "Because it has no policy.", correct: false, why: "Every agent has one." },
        ],
      },
      {
        id: "q2",
        prompt: "What replaces the table in deep reinforcement learning?",
        options: [
          { id: "a", text: "A neural network that outputs Q for a state and action.", correct: true, why: "It generalizes across nearby states instead of storing each one." },
          { id: "b", text: "A larger table.", correct: false, why: "The size is the problem being solved." },
          { id: "c", text: "A decision tree over the states.", correct: false, why: "Networks are the standard choice here." },
          { id: "d", text: "A Gaussian density model.", correct: false, why: "That is anomaly detection." },
        ],
      },
      {
        id: "q3",
        prompt: "What target does the network fit toward?",
        options: [
          { id: "a", text: "The reward plus the discounted best Q of the next state.", correct: true, why: "The Bellman target, learned by regression on experienced transitions." },
          { id: "b", text: "The reward alone.", correct: false, why: "That discards everything after the current step." },
          { id: "c", text: "The average reward over all actions.", correct: false, why: "It uses the best next action." },
          { id: "d", text: "The number of steps taken.", correct: false, why: "Step counts are not values." },
        ],
      },
      {
        id: "q4",
        prompt: "Why is the simulation gap a problem?",
        options: [
          { id: "a", text: "Because a policy tuned in simulation can behave badly on real hardware.", correct: true, why: "Simulators never capture every effect, and the policy exploits what they miss." },
          { id: "b", text: "Because simulations are slower than reality.", correct: false, why: "They are usually faster." },
          { id: "c", text: "Because rewards cannot be defined in simulation.", correct: false, why: "They can, and that is part of the design." },
          { id: "d", text: "Because Q-learning needs a real environment.", correct: false, why: "It works fine in simulation." },
        ],
      },
      {
        id: "q5",
        prompt: "What makes RL riskier to deploy than supervised learning?",
        options: [
          { id: "a", text: "It acts while it is still bad, and its failures happen in the world rather than on a test set.", correct: true, why: "That is why deployments use a safety layer and a fallback controller." },
          { id: "b", text: "It requires more labels.", correct: false, why: "It needs no labels at all." },
          { id: "c", text: "It cannot be trained in simulation.", correct: false, why: "It usually is." },
          { id: "d", text: "It has no cost function.", correct: false, why: "It has a return, which plays that role." },
        ],
      },
    ],
    source: { label: "Watch the week on Coursera", url: C3 },
  },
];

export const week10: Unit[] = [...week10Base, ...week10Extra];
