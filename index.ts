export default function register(api: any) {
  api.registerTool({
    name: "binance.get_price",
    description:
      "Fetch the current spot price for a trading pair from Binance (e.g. BTCUSDT, ETHUSDT)",
    inputSchema: {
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
    handler: async (input: any) => {
      const symbol = input.symbol.toUpperCase();
      const url = `https://api.binance.com/api/v3/ticker/price?symbol=${encodeURIComponent(symbol)}`;

      const res = await fetch(url);
      if (!res.ok) {
        throw new Error(`Binance API returned ${res.status}`);
      }

      const data = await res.json();
      return {
        symbol: data.symbol,
        price: data.price,
      };
    },
  });
}
