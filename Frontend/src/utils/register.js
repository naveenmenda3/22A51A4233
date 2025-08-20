

export async function registerUser({
  email,
  name,
  mobileNo,
  githubusername,
  rollNo,
  accessCode,
}) {
  const url = "http://20.244.56.144/evaluation-service/register";
  const body = {
    email,
    name,
    mobileNo,
    githubusername,
    rollNo,
    accessCode,
  };

  try {
    const response = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(body),
    });
    if (!response.ok) {
      throw new Error(`Registration failed: ${response.status}`);
    }
    return await response.json();
  } catch (error) {
    throw error;
  }
}
