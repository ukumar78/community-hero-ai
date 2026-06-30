export async function analyzeImage(image) {
  const formData = new FormData();
  formData.append("image", image);

  const response = await fetch("http://localhost:5000/analyze", {
    method: "POST",
    body: formData,
  });

  if (!response.ok) {
    throw new Error("AI request failed");
  }

  const data = await response.json();

  return data.result;
} 