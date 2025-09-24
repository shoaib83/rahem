 export default function Home() {
  const products = [
    { id: 1, name: "Shoaib T-Shirt", price: "$20", img: "https://picsum.photos/200/200?1", color: "#FFCDD2" },
    { id: 2, name: "Shoaib Cap", price: "$15", img: "https://picsum.photos/200/200?2", color: "#C8E6C9" },
    { id: 3, name: "Shoaib Mug", price: "$10", img: "https://picsum.photos/200/200?3", color: "#BBDEFB" },
    { id: 4, name: "Shoaib Bag", price: "$25", img: "https://picsum.photos/200/200?4", color: "#FFF9C4" },
    { id: 5, name: "Shoaib Shoes", price: "$30", img: "https://picsum.photos/200/200?5", color: "#D1C4E9" },
    { id: 6, name: "Shoaib Jacket", price: "$40", img: "https://picsum.photos/200/200?6", color: "#FFECB3" },
    { id: 7, name: "Shoaib Watch", price: "$50", img: "https://picsum.photos/200/200?7", color: "#B2DFDB" },
  ];

  return (
    <div style={{ fontFamily: "sans-serif", background: "#f0f0f0", minHeight: "100vh", padding: "20px" }}>
      <h1 style={{ textAlign: "center", color: "#333", marginBottom: "30px" }}>Shoaib Shop</h1>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px,1fr))", gap: "20px" }}>
        {products.map(product => (
          <div key={product.id} style={{ background: product.color, borderRadius: "10px", padding: "15px", textAlign: "center", boxShadow: "0 2px 5px rgba(0,0,0,0.1)" }}>
            <img src={product.img} alt={product.name} style={{ width: "100%", borderRadius: "10px" }} />
            <h3 style={{ margin: "10px 0", color: "#555" }}>{product.name}</h3>
            <p style={{ margin: "5px 0", color: "#777" }}>{product.price}</p>
            <button style={{ padding: "10px 20px", background: "#0070f3", color: "#fff", border: "none", borderRadius: "5px", cursor: "pointer" }}>Buy Now</button>
          </div>
        ))}
      </div>
    </div>
  );
}
