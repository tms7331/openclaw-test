export default function register(api: any) {
  api.registerTool(
    {
      name: "binance_get_price",
      description:
        "Fetch the current spot price for a trading pair from Binance (e.g. BTCUSDT, ETHUSDT)",
      parameters: {
        type: "object",
        additionalProperties: false,
        properties: {
          symbol: {
            type: "string",
            description: "Trading pair symbol, e.g. BTCUSDT or ETHUSDT",
          },
        },
        required: ["symbol"],
      },
    },
    {
      execute: async (_id: string, params: any) => {
        const symbol = params.symbol.toUpperCase();
        const url = `https://api.binance.com/api/v3/ticker/price?symbol=${encodeURIComponent(symbol)}`;

        const res = await fetch(url);
        if (!res.ok) {
          throw new Error(`Binance API returned ${res.status}`);
        }

        const data = await res.json();
        return {
          content: [
            {
              type: "text",
              text: JSON.stringify({ symbol: data.symbol, price: data.price }),
            },
          ],
        };
      },
    }
  );
}
