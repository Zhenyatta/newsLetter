export const subscribe = async (email: string) => {
  const res = await fetch("https://newsletterbe.onrender.com/api/subscribe", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ email }),
  });

  if (!res.ok) {
    throw new Error("Subscription failed");
  }

  return res.json();
};
