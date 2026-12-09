import type { Unit } from "../types";

const C3 =
  "https://www.coursera.org/learn/unsupervised-learning-recommenders-reinforcement-learning";

const week10Base: Unit[] = [
  {
    id: "c3w3u1",
    title: "Learning from a reward, not an answer",
    kicker: "Course 3, Week 3, Unit 1",
    minutes: 5,
    summary: "Nobody says what the right move was. The only feedback is a number, arriving after the fact, that says how the whole run went.",
    covers: [
      "What reinforcement learning is, and where it is used",
      "The agent, the environment, and the loop between them",
      "Why credit assignment is the hard part",
      "How this differs from everything earlier in the course",
    ],
    blocks: [
      {
        kind: "lead",
        text: "In supervised learning every example comes with its answer. In reinforcement learning the agent acts, the world answers with a reward, and the agent has to work out which of its earlier actions earned that reward.",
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
        text: "The applications in the course are a walking robot, a factory scheduling chips, financial trading, and a helicopter doing stunts. The common shape is a run of decisions where a good early move may only pay off much later.",
      },
      { kind: "h", text: "Why it is hard" },
      {
        kind: "p",
        text: "The reward arrives late and it is a single number for the whole run. If a robot falls over after twelve steps, which of the twelve was wrong? That question is called credit assignment, and every method this week is a different answer to it.",
      },
      {
        kind: "p",
        text: "The second difficulty is that the agent's own choices decide what it gets to learn from. A policy that never tries a door never learns what is behind it.",
      },
      {
        kind: "caveat",
        title: "A reward is a stand-in for what you actually want",
        text: "The agent optimizes the number you wrote down, exactly and without judgment. A boat-racing agent rewarded for collecting power-ups may learn to circle them instead of finishing the race. That is not a malfunction. It is the reward doing exactly what it says. Writing a reward that cannot be gamed is the hardest part of applying reinforcement learning, and it is where most real failures start.",
      },
      {
        kind: "p",
        text: "The rest of the week builds the vocabulary properly: return, then the Markov decision process, then the value function, then one working algorithm.",
      },
    ],
    quiz: [
      {
        id: "q1",
        prompt: "What feedback does a reinforcement learning agent get?",
        options: [
          { id: "a", text: "A reward signal, often late, not a label for each action.", correct: true, why: "That delay is what makes credit assignment the central problem." },
          { id: "b", text: "The correct action at every step.", correct: false, why: "That would be supervised learning." },
          { id: "c", text: "A gradient from a person.", correct: false, why: "No person supplies gradients." },
          { id: "d", text: "The full future state of the world.", correct: false, why: "The agent sees only what the environment returns." },
        ],
      },
      {
        id: "q2",
        prompt: "What is credit assignment?",
        options: [
          { id: "a", text: "Working out which earlier actions deserve the blame or the credit for a reward.", correct: true, why: "A late reward for the whole run does not say which step mattered." },
          { id: "b", text: "Assigning labels to training examples.", correct: false, why: "That is preparing supervised data." },
          { id: "c", text: "Spreading the computation across machines.", correct: false, why: "Nothing to do with the learning problem." },
          { id: "d", text: "Splitting a reward between several agents.", correct: false, why: "That is one special case, not the general problem." },
        ],
      },
      {
        id: "q3",
        prompt: "Why does the agent's own policy make learning harder?",
        options: [
          { id: "a", text: "Because it decides which situations the agent ever meets, and so can learn from.", correct: true, why: "Untried actions stay unknown, which is why exploration is needed." },
          { id: "b", text: "Because it changes the reward function.", correct: false, why: "The reward belongs to the environment." },
          { id: "c", text: "Because it has to be differentiable.", correct: false, why: "Q-learning needs no gradients." },
          { id: "d", text: "Because it is given in advance.", correct: false, why: "It is the thing the agent is trying to find." },
        ],
      },
      {
        id: "q4",
        prompt: "An agent rewarded for collecting power-ups learns to circle them and never finishes the race. What is the cause?",
        options: [
          { id: "a", text: "The reward measured the wrong thing, and the agent optimized it exactly.", correct: true, why: "This is reward design, not a learning bug." },
          { id: "b", text: "The learning rate was too low.", correct: false, why: "It learned the wrong objective very well." },
          { id: "c", text: "The discount factor was too high.", correct: false, why: "Changing gamma would not change what is being maximized." },
          { id: "d", text: "The state space was too large.", correct: false, why: "Size is not the issue here." },
        ],
      },
      {
        id: "q5",
        prompt: "Which problem is a natural fit for reinforcement learning?",
        options: [
          { id: "a", text: "Driving a robot leg so it walks, where all you can observe is a fall or a step forward.", correct: true, why: "Decisions in sequence with late feedback are exactly the setting." },
          { id: "b", text: "Sorting emails into spam and not spam.", correct: false, why: "Each email has a label, so it is supervised." },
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
    summary: "Rewards arrive over time, so they have to be added up. One number, gamma, decides how much the future counts.",
    covers: [
      "The discounted return",
      "What gamma does to the arithmetic",
      "Reading gamma as patience",
      "Why a discount is needed at all",
    ],
    blocks: [
      {
        kind: "lead",
        text: "What an agent maximizes is not this step's reward. It is the sum of all the rewards to come, with each one shrunk a little for arriving later.",
      },
      {
        kind: "formula",
        text: "return = R_0 + gamma * R_1 + gamma^2 * R_2 + gamma^3 * R_3 + ...",
        caption: "R_t is the reward received t steps from now, and 0 < gamma < 1 is the discount factor.",
      },
      {
        kind: "analogy",
        text: "Money later is worth less than money now, partly because you might not be around to collect it. Gamma is that discount, applied to every step instead of every year.",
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
        result: "A reward of 1 arriving now is worth 1. The same reward one step later is worth gamma, which at 0.9 is 0.9.",
      },
      {
        kind: "p",
        text: "So gamma close to 1 makes the agent patient: a big reward ten steps away still counts. Gamma small makes it impatient: only the next few steps matter.",
      },
      {
        kind: "p",
        text: "The discount also keeps the sum finite. With gamma below 1 the endless series settles on a total, so an agent that keeps earning a reward forever still has a bounded return, which is what makes two runs comparable.",
      },
      {
        kind: "caveat",
        title: "The discount is a modeling choice with consequences",
        text: "Gamma is not a free dial to tune for accuracy. It says how much the future matters, and the agent will act on that. Set it too low and a factory scheduler will happily wear out a machine today for a small gain, because the wear that shows up in a hundred steps is worth almost nothing at that discount. Set it too high and learning gets noisy, because the agent is chasing rewards far past the horizon it can actually estimate. In settings where safety matters, gamma is a statement about which trade-offs between now and later are acceptable.",
      },
      {
        kind: "p",
        text: "With a way to score a whole run, the next question is what the agent needs to know at each moment in order to choose well.",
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
          { id: "d", text: "The rewards of every agent added together.", correct: false, why: "A return belongs to one run." },
        ],
      },
      {
        id: "q2",
        prompt: "A reward of 1 arrives every step forever. What is the return at gamma 0.9?",
        options: [
          { id: "a", text: "10", correct: true, why: "The series 1/(1 - gamma) gives 10." },
          { id: "b", text: "1", correct: false, why: "That ignores every future reward." },
          { id: "c", text: "0.9", correct: false, why: "That is the value of the second reward alone." },
          { id: "d", text: "Infinite", correct: false, why: "The discount makes the series settle." },
        ],
      },
      {
        id: "q3",
        prompt: "What does a small gamma mean for the agent's behavior?",
        options: [
          { id: "a", text: "It is impatient: only rewards in the next few steps matter much.", correct: true, why: "Distant rewards get discounted down to nearly nothing." },
          { id: "b", text: "It is patient and plans far ahead.", correct: false, why: "That is gamma close to 1." },
          { id: "c", text: "It ignores rewards entirely.", correct: false, why: "Immediate rewards still count in full." },
          { id: "d", text: "It learns faster.", correct: false, why: "How fast it learns depends on other settings." },
        ],
      },
      {
        id: "q4",
        prompt: "Why is a discount below 1 needed at all?",
        options: [
          { id: "a", text: "Because it keeps the sum over an endless future finite and comparable.", correct: true, why: "Without it, a stream that never ends would have an infinite return." },
          { id: "b", text: "Because rewards must be between 0 and 1.", correct: false, why: "Rewards can be any real number." },
          { id: "c", text: "Because the state space is discrete.", correct: false, why: "The discount has nothing to do with how states are written." },
          { id: "d", text: "Because gamma is a learning rate.", correct: false, why: "It is a separate setting with a different meaning." },
        ],
      },
      {
        id: "q5",
        prompt: "A scheduler with gamma 0.2 wears out a machine today for a small gain. What explains it?",
        options: [
          { id: "a", text: "The future cost is discounted to almost nothing, so it does not enter the decision.", correct: true, why: "Gamma sets the trade-off between now and later, and this one is set badly for the task." },
          { id: "b", text: "The reward function is undefined.", correct: false, why: "It is defined and being maximized." },
          { id: "c", text: "The state space is too large.", correct: false, why: "Size is not the cause." },
          { id: "d", text: "Exploration is too high.", correct: false, why: "Exploration affects what gets tried, not how outcomes are valued." },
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
    summary: "States, actions, rewards, and a rule for what happens next. Write those four things down and the problem is fully described.",
    covers: [
      "The four parts of an MDP",
      "The Markov assumption, in plain words",
      "What a policy is",
      "Where the randomness lives",
    ],
    blocks: [
      {
        kind: "lead",
        text: "An MDP is the formal description of the world the agent acts in. It fits on a line and it is complete enough to define the whole problem.",
      },
      {
        kind: "list",
        items: [
          "States: everything that matters about the situation right now, such as the robot's position and speed.",
          "Actions: what the agent can do from a state, such as which of four thrusters to fire.",
          "Rewards: the number received for being in a state or making a move, such as plus one for going forward.",
          "Next state: what follows from the current state and action, which may be uncertain.",
        ],
      },
      {
        kind: "analogy",
        text: "A board game with a rulebook. The position of the pieces is the state, the legal moves are the actions, and the rulebook says what the board looks like after a move. The reward is what the game pays out for the position you reach.",
      },
      { kind: "h", text: "The Markov assumption" },
      {
        kind: "p",
        text: "The next state depends only on the current state and the action, not on the whole history that led there. That is what keeps the problem tractable: the state has to be a complete summary of the present.",
      },
      {
        kind: "p",
        text: "If the state leaves out something that matters, the assumption breaks. A robot that knows its position but not its speed cannot tell where it will be next, so speed belongs in the state.",
      },
      {
        kind: "p",
        text: "A policy is the agent's rule for choosing an action in each state, written pi(s). Reinforcement learning is the search for the policy that gets the highest return.",
      },
      {
        kind: "caveat",
        title: "Where the randomness comes from",
        text: "Two different things can be uncertain, and they need different handling. The environment can be random, as when a robot's wheels slip, and the policy can be random, as when the agent explores. The first is part of the problem, and it is handled by averaging over outcomes. The second is a choice the agent makes, and it is handled by shifting gradually toward actions that look better. Confusing the two produces a policy that looks uncertain when it is only badly explored, or one that always takes the best known action when it should hedge.",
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
          { id: "a", text: "States, actions, rewards, and how the state changes.", correct: true, why: "Those four fully describe the problem." },
          { id: "b", text: "Features, labels, weights, and a loss.", correct: false, why: "That is supervised learning." },
          { id: "c", text: "Users, items, ratings, and features.", correct: false, why: "That is a recommender." },
          { id: "d", text: "Centroids, distances, and K.", correct: false, why: "That is k-means." },
        ],
      },
      {
        id: "q2",
        prompt: "What does the Markov assumption say?",
        options: [
          { id: "a", text: "The next state depends only on the current state and the action.", correct: true, why: "The state has to summarize everything that matters about now." },
          { id: "b", text: "Rewards are always positive.", correct: false, why: "Rewards can be negative." },
          { id: "c", text: "The policy is fixed in advance.", correct: false, why: "The policy is what gets learned." },
          { id: "d", text: "Actions are chosen at random.", correct: false, why: "Randomness in the policy is a separate choice." },
        ],
      },
      {
        id: "q3",
        prompt: "A robot's state records position but not speed, and its next position cannot be predicted. What is wrong?",
        options: [
          { id: "a", text: "The state is not a complete summary, so the Markov assumption fails.", correct: true, why: "Speed is needed to predict the next state, so it belongs in the state." },
          { id: "b", text: "The reward is too small.", correct: false, why: "Reward size has nothing to do with it." },
          { id: "c", text: "Gamma is too high.", correct: false, why: "The discount does not affect predictability." },
          { id: "d", text: "The actions are continuous.", correct: false, why: "Continuous actions are allowed." },
        ],
      },
      {
        id: "q4",
        prompt: "What is a policy?",
        options: [
          { id: "a", text: "A rule that picks an action for each state.", correct: true, why: "Learning means finding the policy with the highest return." },
          { id: "b", text: "The list of all rewards.", correct: false, why: "Rewards belong to the environment." },
          { id: "c", text: "The discount factor.", correct: false, why: "Gamma is one number that shapes the return." },
          { id: "d", text: "The set of states you can reach.", correct: false, why: "That is part of the environment's description." },
        ],
      },
      {
        id: "q5",
        prompt: "What is the difference between a random environment and a random policy?",
        options: [
          { id: "a", text: "The first is uncertainty in the world. The second is deliberate randomness in the agent's choices, used to explore.", correct: true, why: "One is part of the problem, the other is a way of learning." },
          { id: "b", text: "They are the same thing.", correct: false, why: "They come from different places and need different fixes." },
          { id: "c", text: "The first only happens in games.", correct: false, why: "Robotics and scheduling both have it." },
          { id: "d", text: "The second only happens with neural networks.", correct: false, why: "Tabular Q-learning uses it too." },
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
    summary: "One function answers the whole question: if I am here and I do this, how much reward can I expect from now on?",
    covers: [
      "The state-action value function Q",
      "The best Q, and what it means for the policy",
      "The Bellman equation, and why it has to hold",
      "A worked example of value flowing backward",
    ],
    blocks: [
      {
        kind: "lead",
        text: "The agent has to compare actions, so it needs a number for each one. Q of a state and an action is the return you can expect if you take that action and then behave well from then on.",
      },
      {
        kind: "formula",
        text: "Q(s, a) = the best possible return from taking action a in state s",
        caption: "Q star, written Q*, is the version under the best possible policy.",
      },
      {
        kind: "analogy",
        text: "A chess player looking at a position and a candidate move. The number in their head is not what happens next. It is how the whole game is likely to go from there if they play well.",
      },
      { kind: "h", text: "Why Q is enough" },
      {
        kind: "p",
        text: "If you knew Q* for every state and action, choosing would be trivial: in any state, take the action with the largest Q*. No search, no planning, one comparison.",
      },
      {
        kind: "p",
        text: "That is why Q is the thing worth learning. The problem becomes estimating a table of numbers, and the policy falls out of the table.",
      },
      { kind: "h", text: "The Bellman equation" },
      {
        kind: "formula",
        text: "Q(s, a) = R(s) + gamma * max over a' of Q(s', a')",
        caption: "The reward now, plus the discounted value of the best action available in the next state.",
      },
      {
        kind: "p",
        text: "The value of an action has two parts and nothing else: the reward it earns right away, and the value of the position it puts you in. That recursion is what makes learning possible, because it defines each Q in terms of other Q values.",
      },
      {
        kind: "example",
        title: "Value flowing backward from a single reward",
        steps: [
          "A robot gets 100 when it reaches the goal and 0 everywhere else. Gamma is 0.9.",
          "One step from the goal, moving forward leads to the goal. Q of that move is 0 plus 0.9 times 100, which is 90.",
          "Two steps away, the move toward the goal leads to the state worth 90, so its Q is 0 plus 0.9 times 90, which is 81.",
          "Three steps away it is 72.9. The reward has spread backward one step at a time.",
        ],
        result: "Nobody labeled the in-between states. The recursion carried the value backward from the one place a reward was ever given.",
      },
      {
        kind: "caveat",
        title: "The maximum hides the risk",
        text: "The Bellman equation takes the max over next actions, so Q* describes the expected return under the best policy, not the safest one. If two actions have the same expected value but very different spread, Q cannot tell them apart, and the agent treats a coin flip the same as a sure thing. Where a rare bad outcome matters, such as a robot near a person or a live trading account, the value function needs a separate safety constraint, or the reward itself has to punish the spread.",
      },
    ],
    quiz: [
      {
        id: "q1",
        prompt: "What does Q(s, a) mean?",
        options: [
          { id: "a", text: "The return expected from taking action a in state s and then acting well after that.", correct: true, why: "It values the action plus everything that follows it." },
          { id: "b", text: "The immediate reward for action a.", correct: false, why: "That is only the first part of the sum." },
          { id: "c", text: "The probability of reaching state s.", correct: false, why: "It is a return, not a probability." },
          { id: "d", text: "The number of times action a was tried.", correct: false, why: "Counts appear in some exploration schemes, not in Q." },
        ],
      },
      {
        id: "q2",
        prompt: "If Q* were known everywhere, how would the agent choose?",
        options: [
          { id: "a", text: "Take the action with the largest Q* in the current state.", correct: true, why: "That one comparison is the best possible policy." },
          { id: "b", text: "Try every action in turn.", correct: false, why: "No exploration is needed once the values are exact." },
          { id: "c", text: "Take the average of all the Q values.", correct: false, why: "Averaging would pick a worse action on purpose." },
          { id: "d", text: "Choose at random.", correct: false, why: "That throws away what Q knows." },
        ],
      },
      {
        id: "q3",
        prompt: "A reward of 100 sits one step away and gamma is 0.9. What is Q for the move that reaches it?",
        options: [
          { id: "a", text: "90", correct: true, why: "Zero reward now plus 0.9 times 100." },
          { id: "b", text: "100", correct: false, why: "That ignores the discount for arriving one step later." },
          { id: "c", text: "10", correct: false, why: "That is 100 times 0.1." },
          { id: "d", text: "0", correct: false, why: "The reward is real and one step away." },
        ],
      },
      {
        id: "q4",
        prompt: "What does the Bellman equation say?",
        options: [
          { id: "a", text: "The value of an action is the reward now plus the discounted value of the best next action.", correct: true, why: "That recursion defines each value in terms of others." },
          { id: "b", text: "The value of an action is its reward now, and nothing else.", correct: false, why: "That would be an agent that only sees one step." },
          { id: "c", text: "The value is the average reward over all actions.", correct: false, why: "It uses the best next action, not the average." },
          { id: "d", text: "The value is the number of steps to the goal.", correct: false, why: "It is a return, not a distance." },
        ],
      },
      {
        id: "q5",
        prompt: "Two actions have the same Q. One is certain, the other is a coin flip between great and terrible. What does Q tell you?",
        options: [
          { id: "a", text: "Nothing about the difference. It only tracks the expected return.", correct: true, why: "Risk is invisible to a value that just averages outcomes." },
          { id: "b", text: "Take the coin flip, since it might be great.", correct: false, why: "Q has no preference between them." },
          { id: "c", text: "Take the certain one, since Q punishes variance.", correct: false, why: "Q has no variance term." },
          { id: "d", text: "Q is undefined when outcomes vary.", correct: false, why: "It is defined as an expected value." },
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
      "Choosing actions with epsilon-greedy",
      "The update rule, term by term",
      "A worked update with real numbers",
      "Why it settles, and what it needs in order to",
    ],
    blocks: [
      {
        kind: "lead",
        text: "Q-learning needs no model of the world. It plays, watches what happened, and corrects its own estimate after every step.",
      },
      {
        kind: "formula",
        text: "Q(s, a) <- Q(s, a) + alpha * ( R(s) + gamma * max over a' of Q(s', a') - Q(s, a) )",
        caption: "alpha is the learning rate, and the bracketed term is the surprise.",
      },
      {
        kind: "analogy",
        text: "Guessing how long a commute takes. You had a number in mind, today took longer, so you move your guess part of the way toward today's result. One bad day does not wipe out years of experience, because you only move a fraction of the distance.",
      },
      { kind: "h", text: "Choosing actions while learning" },
      {
        kind: "p",
        text: "The agent cannot only take its best known action, or it never finds anything better. Epsilon-greedy handles this with one number: with probability epsilon pick a random action, otherwise pick the one with the highest Q.",
      },
      {
        kind: "p",
        text: "Starting with a larger epsilon and lowering it over time is common: explore widely at first, use what has been learned later.",
      },
      {
        kind: "example",
        title: "One update, with numbers",
        steps: [
          "The agent is in state s and takes action a. The current estimate is Q(s, a) = 2.0.",
          "The step earns a reward of 1 and lands in a state whose best known value is 3.0. Gamma is 0.9.",
          "The target is 1 + 0.9 times 3.0, which is 3.7. The old estimate was 2.0, so the surprise is 1.7.",
          "With alpha 0.5, the update adds half of 1.7, which is 0.85. The new estimate is 2.85.",
        ],
        result: "Nothing was replaced outright. The estimate moved halfway toward the target, which is why one unusual step does not destroy what was already learned.",
      },
      {
        kind: "steps",
        items: [
          { label: "Initialize", text: "Set every Q value to zero or a small random number." },
          { label: "Act", text: "In the current state, choose an action with epsilon-greedy." },
          { label: "Observe", text: "Record the reward and the next state." },
          { label: "Update", text: "Move Q for that pair toward the reward plus the discounted best value of the next state." },
          { label: "Repeat", text: "Keep going for many episodes, letting epsilon shrink over time." },
        ],
      },
      {
        kind: "caveat",
        title: "The guarantees depend on conditions you must actually meet",
        text: "Q-learning settles on the best values only if every state and action pair is visited over and over and the learning rate shrinks in a suitable way. Neither holds exactly in practice. A frozen epsilon means exploration never fully stops, a fixed alpha means the estimates keep moving, and a state space too large to list means many pairs are never tried at all. In practice you stop when performance on held-out episodes stops improving, and you should expect a good policy rather than the best one.",
      },
    ],
    quiz: [
      {
        id: "q1",
        prompt: "What does epsilon-greedy do?",
        options: [
          { id: "a", text: "Takes a random action with probability epsilon, otherwise the best known action.", correct: true, why: "That balances trying unknown actions against using what is known." },
          { id: "b", text: "Always takes the best known action.", correct: false, why: "That is greedy, and it stops learning about alternatives." },
          { id: "c", text: "Always takes a random action.", correct: false, why: "That never uses what has been learned." },
          { id: "d", text: "Averages all the Q values.", correct: false, why: "No averaging is involved." },
        ],
      },
      {
        id: "q2",
        prompt: "Q is 2.0, reward is 1, the best next value is 3.0, gamma is 0.9, alpha is 0.5. What is the new Q?",
        options: [
          { id: "a", text: "2.85", correct: true, why: "The target is 3.7, the surprise is 1.7, and half of that is added to 2.0." },
          { id: "b", text: "3.7", correct: false, why: "That is the target, which Q reaches only at alpha 1." },
          { id: "c", text: "2.0", correct: false, why: "That would mean no update at all." },
          { id: "d", text: "1.7", correct: false, why: "That is the surprise, not the new estimate." },
        ],
      },
      {
        id: "q3",
        prompt: "What does the bracketed term in the update represent?",
        options: [
          { id: "a", text: "The gap between the target and the current estimate: the surprise.", correct: true, why: "The update moves the estimate toward the target by a fraction of that gap." },
          { id: "b", text: "How many times the action was taken.", correct: false, why: "Counts are not in this rule." },
          { id: "c", text: "The reward on its own.", correct: false, why: "The reward is only part of the target." },
          { id: "d", text: "The learning rate.", correct: false, why: "Alpha multiplies the term." },
        ],
      },
      {
        id: "q4",
        prompt: "Why move the estimate by a fraction of the surprise instead of replacing it?",
        options: [
          { id: "a", text: "Because one step is noisy, and moving partway keeps the evidence already gathered.", correct: true, why: "Averaging over many noisy samples is what lets the estimate settle." },
          { id: "b", text: "Because the surprise is always negative.", correct: false, why: "It can have either sign." },
          { id: "c", text: "Because Q has to stay between 0 and 1.", correct: false, why: "Q can be any real number." },
          { id: "d", text: "Because alpha is set by the environment.", correct: false, why: "Alpha is chosen by whoever designs the learner." },
        ],
      },
      {
        id: "q5",
        prompt: "What does Q-learning need in order to settle on the best values in theory?",
        options: [
          { id: "a", text: "Every state and action pair visited over and over, with a learning rate that shrinks in the right way.", correct: true, why: "Those conditions rarely hold exactly, which is why practice stops at good enough." },
          { id: "b", text: "A policy that can be differentiated.", correct: false, why: "Tabular Q-learning has no gradients." },
          { id: "c", text: "A known model of the environment.", correct: false, why: "It is model-free." },
          { id: "d", text: "A discount factor of exactly 1.", correct: false, why: "Gamma has to stay below 1 for the return to be bounded." },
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
      "Splitting states into bins, and what that costs",
      "Learning Q with a neural network",
      "The practical costs and risks of reinforcement learning",
    ],
    blocks: [
      {
        kind: "lead",
        text: "Q-learning as described keeps one number per state and action. That works for a lunar lander with three actions only if the states can be listed, and they cannot.",
      },
      {
        kind: "p",
        text: "The lander's state is eight numbers: horizontal position, height, horizontal speed, vertical speed, angle, spin, and whether each leg is touching the ground. Every one of them is continuous.",
      },
      {
        kind: "p",
        text: "Cut each of the eight into ten bins and you have ten to the eighth states, a hundred million, most of which the agent will never visit. A table that size cannot be filled by experience.",
      },
      {
        kind: "analogy",
        text: "A street-level map of a whole country. The detail that makes it useful is exactly what makes it impossible to carry. You need something that generalizes between the places you have been.",
      },
      { kind: "h", text: "Learning the function instead of the table" },
      {
        kind: "p",
        text: "The fix is to train a neural network to output Q for a state and action, so nearby states share what has been learned. Training uses the same Bellman idea: take a step, compute the target R plus gamma times the best next value, and fit the network toward it.",
      },
      {
        kind: "p",
        text: "This is deep reinforcement learning, and the course's lunar lander assignment is exactly this setup: eight inputs, four actions, and a network trained on the steps the agent experiences.",
      },
      {
        kind: "table",
        head: ["Cost", "What it means in practice"],
        rows: [
          ["Samples", "Millions of steps, usually in simulation, before behavior is good"],
          ["Simulation gap", "A policy tuned in a simulator can fail on real hardware"],
          ["Reward design", "A wrong reward produces confident wrong behavior"],
          ["Exploration risk", "A learning agent tries things nobody would approve of"],
        ],
      },
      {
        kind: "caveat",
        title: "Reinforcement learning is the least forgiving method in this course",
        text: "Supervised learning fails by being inaccurate, and you find out on a test set. Reinforcement learning fails by acting, and it acts while it is still bad. That is acceptable in a game or a simulator and not acceptable on a robot near people or on a live trading account. Real deployments put a hard safety layer between the learned policy and the motors, train mostly in simulation, and keep a fallback controller that takes over when the learned policy leaves a known safe range. Those layers are not part of the algorithm, and they are not optional.",
      },
      {
        kind: "p",
        text: "That completes the course: regression and classification, neural networks, the practice of getting a model to work, and then clustering, recommenders and reinforcement learning. The thread through every week is the same: a model, a cost, and a way to improve it.",
      },
    ],
    quiz: [
      {
        id: "q1",
        prompt: "Why can a Q table not be used for the lunar lander?",
        options: [
          { id: "a", text: "Its state is eight continuous numbers, so there are far too many states to list.", correct: true, why: "Binning gives hundreds of millions of states that experience could never fill." },
          { id: "b", text: "Because it has more than two actions.", correct: false, why: "Four actions would be fine in a table." },
          { id: "c", text: "Because the rewards are negative.", correct: false, why: "Negative rewards are allowed." },
          { id: "d", text: "Because it has no policy.", correct: false, why: "Every agent has one." },
        ],
      },
      {
        id: "q2",
        prompt: "What replaces the table in deep reinforcement learning?",
        options: [
          { id: "a", text: "A neural network that outputs Q for a state and action.", correct: true, why: "It generalizes across nearby states instead of storing each one." },
          { id: "b", text: "A bigger table.", correct: false, why: "Size is the problem being solved." },
          { id: "c", text: "A decision tree over the states.", correct: false, why: "Networks are the standard choice here." },
          { id: "d", text: "A Gaussian density model.", correct: false, why: "That is anomaly detection." },
        ],
      },
      {
        id: "q3",
        prompt: "What target does the network fit toward?",
        options: [
          { id: "a", text: "The reward plus the discounted best Q of the next state.", correct: true, why: "That is the Bellman target, learned by regression on the steps the agent experienced." },
          { id: "b", text: "The reward alone.", correct: false, why: "That throws away everything after the current step." },
          { id: "c", text: "The average reward over all actions.", correct: false, why: "It uses the best next action." },
          { id: "d", text: "The number of steps taken.", correct: false, why: "Step counts are not values." },
        ],
      },
      {
        id: "q4",
        prompt: "Why is the simulation gap a problem?",
        options: [
          { id: "a", text: "Because a policy tuned in simulation can behave badly on real hardware.", correct: true, why: "Simulators never capture everything, and the policy exploits what they miss." },
          { id: "b", text: "Because simulations run slower than reality.", correct: false, why: "They usually run faster." },
          { id: "c", text: "Because rewards cannot be defined in simulation.", correct: false, why: "They can, and that is part of the design." },
          { id: "d", text: "Because Q-learning needs a real environment.", correct: false, why: "It works fine in simulation." },
        ],
      },
      {
        id: "q5",
        prompt: "What makes RL riskier to deploy than supervised learning?",
        options: [
          { id: "a", text: "It acts while it is still bad, and its failures happen in the world rather than on a test set.", correct: true, why: "That is why deployments use a safety layer and a fallback controller." },
          { id: "b", text: "It needs more labels.", correct: false, why: "It needs no labels at all." },
          { id: "c", text: "It cannot be trained in simulation.", correct: false, why: "It usually is." },
          { id: "d", text: "It has no cost function.", correct: false, why: "It has a return, which plays that role." },
        ],
      },
    ],
    source: { label: "Watch the week on Coursera", url: C3 },
  },
];

export const week10: Unit[] = [...week10Base, ...week10Extra];
