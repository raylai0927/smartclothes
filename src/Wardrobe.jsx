export default function Wardrobe() {
  const items = [
    { id: 1, name: "白T恤", emoji: "👕" },
    { id: 2, name: "牛仔褲", emoji: "👖" },
    { id: 3, name: "外套", emoji: "🧥" },
    { id: 4, name: "運動鞋", emoji: "👟" },
  ];

  return (
    <div className="min-h-screen bg-gray-100 p-4">
      <h1 className="text-2xl font-bold mb-4">我的衣櫃</h1>
      <div className="grid grid-cols-2 gap-4">
        {items.map((item) => (
          <div
            key={item.id}
            className="bg-white rounded-lg shadow p-4 flex flex-col items-center"
          >
            <span className="text-4xl">{item.emoji}</span>
            <span className="mt-2 text-sm">{item.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
