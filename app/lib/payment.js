const BASE_URL= process.env.NEXT_PUBLIC_SERVER_URL ||  "http://localhost:8000" ;

export const checkoutVerify = async (sessionId) => {
  const response = await fetch(`${BASE_URL}/payments/checkout-verify`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ sessionId }),
  });

  return response.json();
};
