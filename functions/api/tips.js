export async function onRequest() {
  const tips = [
    {
      name: "Park4Night",
      url: "https://www.park4night.com",
      domain: "park4night.com",
      tags: ["stellplatz", "reise"],
      priority: 5
    },
    {
      name: "Camping Wagner",
      url: "https://www.campingwagner.de",
      domain: "campingwagner.de",
      tags: ["zubehör", "shop"],
      priority: 3
    },
    {
      name: "ADAC Camping",
      url: "https://www.pincamp.de",
      domain: "pincamp.de",
      tags: ["camping", "platz"],
      priority: 3
    },
    {
      name: "Reimo",
      url: "https://www.reimo.com",
      domain: "reimo.com",
      tags: ["zubehör", "ausbau"],
      priority: 2
    }
  ];

  return new Response(JSON.stringify(tips), {
    headers: {
      "Content-Type": "application/json"
    }
  });
}
