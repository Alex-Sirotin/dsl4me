// services.js
export async function downloadService() {
  console.log("Downloading...");
  await new Promise(r => setTimeout(r, 500));
  return { file: "data" };
}

export async function validateService() {
  console.log("Validating...");
  await new Promise(r => setTimeout(r, 500));
  return true;
}
