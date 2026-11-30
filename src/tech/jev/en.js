// Jev: the idea and the words inside its drawings.
export default {
  ideas: {
    "jev": { title: "Jev: quick decisions for AI agents", gist: "A small model that answers questions with probabilities instead of text, so an agent doesn’t need a big LLM call for every little choice.", panels: [
      ["Every small choice costs a big call", "An AI agent works in a loop: the LLM decides, a tool runs, the LLM reads the result, and around again, as in “[Workflows and agents](workflows-and-agents)”. Along the way it faces many small questions: is this message urgent, which tool should run next, is this command safe to run? Each one is another full LLM call, so the loop gets slow and costly."],
      ["Answers as numbers, not words", "Jev, a model from TypeSafe AI, doesn’t write text. You give it the situation, here a customer’s message about order 418, plus one or more questions, and it returns a probability for each: “urgent?” 99.9%. A question can be yes or no, a pick from a few options or a score from low to high, and it answers several about the same message at once."],
      ["Does it replace an LLM? No", "Jev can’t write a reply, explain or plan: that’s still the LLM’s job. Its makers borrowed psychologist Daniel Kahneman’s two kinds of thinking, fast and intuitive “System 1” and slow and careful “System 2”, and call Jev a System 1 model. The agent asks Jev the small questions, which is much quicker and cheaper, and keeps the LLM for thinking and writing."],
      ["Use 1: pick the right model", "Before the agent starts, Jev reads the request and picks a model: a fast, cheap one for a quick lookup like “Where’s order 418?”, a powerful one for hard, high-stakes work. It’s the same idea as routing in “[Workflows and agents](workflows-and-agents)”, with Jev doing the sorting instead of an LLM call."],
      ["Use 2: stop a risky command", "Before the agent runs a command, it asks Jev “is this risky?”. `npm test` goes ahead; a command that deletes files is stopped, and the agent is told why. Coding agents already have a check like this, such as auto mode in “[Claude Code: rules it follows](claude-code-rules)”; Jev lets you add one to an agent you build. The same kind of yes/no question can sort a big pile of emails by urgency."],
    ], links: {
      langchain: "How to put Jev inside an agent: model routing and blocking risky tool calls",
      intro: "Jev’s makers on what a System 1 model is, how it compares with an LLM, and where the name comes from",
      quickstart: "Setting up Jev and asking it a first question, from code or in the browser (needs a TypeSafe account)",
      integration: "Using Jev from LangChain, with ready-made routing and safety steps for agents",
    }},
  },

  /* words inside the drawings (draw.js) */
  art: {
    jev: {
      qs: ["urgent?", "which tool?", "safe to run?"], loopCap: "every small question is one more big LLM call",
      msg: "Order 418 still\nhasn’t come, and\nI fly tomorrow!", q: "urgent?", yes: "yes", pct: "99.9%", askCap: "a number your code can use, not a paragraph",
      sys2: "System 2\nslow, writes", sys1: "System 1\nfast, a number", reply: "Sorry! Let me\ncheck order 418…",
      where: "Where’s\norder 418?", fastM: "fast model", fastSub: "quick, cheap", bigM: "powerful model", bigSub: "slower, pricier", routeCap: "an easy lookup goes to the fast model",
      risky: "risky?", lowP: "0.02", highP: "0.98", run: "run", block: "blocked", guardCap: "checked before anything runs",
    },
  },
};
