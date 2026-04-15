import { processPromptWorkflow } from "./app/actions";

async function runTest() {
  console.log("Starting Real Estate AI Workflow Test with Gemini...");
  const testInput =
    "Penthouse tại Vinhomes Central Park, 3 phòng ngủ, view Landmark 81, nội thất dát vàng, giá 15 tỷ.";

  try {
    const result = await processPromptWorkflow(testInput, "realestate");
    console.log("\nWORKFLOW SUCCESSFUL!");
    console.log("------------------------------------------");
    console.log("GENERATED CONTENT PREVIEW:");
    console.log(result.finalResult.substring(0, 500) + "...");
    console.log("------------------------------------------");
    console.log("\nEverything is working perfectly! You are ready to go.");
  } catch (error: any) {
    console.error("\nWORKFLOW FAILED!");
    console.error("Error Message:", error.message);
    if (error.message.includes("401")) {
      console.error("Hint: Your Gemini API key seems invalid or expired.");
    } else if (error.message.includes("429")) {
      console.error("Hint: You hit the rate limit or your account has no credits.");
    }
  }
}

runTest();
