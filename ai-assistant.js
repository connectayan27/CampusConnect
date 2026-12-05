/* Frontend-only sample assistant. Replace ccDemoAnswer with a secure server API call for production. */
function ccDemoAnswer(question,subject){
  const q=question.toLowerCase();
  const answers={
    "Mathematics":"Start by identifying the given values and what you need to find. Write the relevant formula, substitute carefully, and check the units. If you share the exact problem, I can break it into steps.",
    "Physics":"List the known quantities, convert them to SI units, identify the governing law, and substitute into the equation. Draw a small diagram when forces or motion are involved.",
    "Chemistry":"First identify the concept involved (reaction, mole calculation, bonding or equilibrium). Balance the equation if needed, write the known values, and solve one step at a time.",
    "Computer Science":"Break the problem into input, processing and output. Identify the data structures or concepts involved, then trace a small example before writing the final solution.",
    "Programming":"Try to understand the expected input and output first. Then write a small algorithm, convert it into code and test normal and edge cases. Share your code if you want help debugging.",
    "English":"Identify the main idea, note the important terms, and support your answer with a clear example. Keep each paragraph focused on one point."
  };
  let topic=Object.keys(answers).find(k=>subject.toLowerCase().includes(k.toLowerCase()))||"Programming";
  if(q.includes("define")||q.includes("meaning"))return `**${subject} – concept help**\n\nA good definition should state what the concept is and what it is used for. Add one short example to make it clear.\n\n${answers[topic]}`;
  if(q.includes("example"))return `**Example approach for ${subject}**\n\n1. Write the problem statement in your own words.\n2. Identify the given information.\n3. Apply the relevant concept.\n4. Verify the result with a simple test.\n\n${answers[topic]}`;
  return `**Demo study guidance (${subject})**\n\n${answers[topic]}\n\n*This is a simulated frontend response, not a live AI-generated answer. Verify academic answers with your course material or teacher.*`;
}
