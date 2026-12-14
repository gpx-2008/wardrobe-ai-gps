
import { useState, useEffect } from "react";
import { Plus, Search, Trash2, Shirt } from "lucide-react";

function MyCloset() {
  const [items, setItems] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("wardrobeItems")) || [];
    } catch {
      return [];
    }
  });

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [showForm, setShowForm] = useState(false);

  const [name, setName] = useState("");
  const [type, setType] = useState("Tops");
  const [colour, setColour] = useState("");
  const [image, setImage] = useState("");

  const categories = [
    "All", "Tops", "Bottoms", "Dresses",
    "Shoes", "Jackets", "Accessories", "Ethnic Wear"
  ];

  useEffect(() => {
    localStorage.setItem("wardrobeItems", JSON.stringify(items));
  }, [items]);

  function handleImage(e) {
    const file = e.target.files[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      alert("Please select an image.");
      return;
    }

    if (file.size > 3 * 1024 * 1024) {
      alert("Please choose an image smaller than 3 MB.");
      return;
    }

    const reader = new FileReader();
    reader.onload = () => setImage(reader.result);
    reader.readAsDataURL(file);
  }

  function addItem(e) {
    e.preventDefault();

    if (!name.trim() || !image) {
      alert("Please enter a name and upload a photo.");
      return;
    }

    const newItem = {
      id: Date.now(),
      name: name.trim(),
      category: type,
      colour,
      image
    };

    setItems(previous => [...previous, newItem]);

    setName("");
    setColour("");
    setImage("");
    setType("Tops");
    setShowForm(false);
  }

  function deleteItem(id) {
    setItems(previous => previous.filter(item => item.id !== id));
  }

  const filteredItems = items.filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = category === "All" || item.category === category;

    return matchesSearch && matchesCategory;
  });

  return (
    <div className="dashboard-content closet-page">

      <div className="closet-heading">
        <div>
          <p className="eyebrow">YOUR PERSONAL COLLECTION</p>
          <h1>My Closet <span>♡</span></h1>
          <p>Everything you own, beautifully organised.</p>
        </div>

        <button className="add-clothes-button"
          onClick={() => setShowForm(!showForm)}>
          <Plus size={18} /> Add clothes
        </button>
      </div>

      {showForm && (
        <form className="closet-form" onSubmit={addItem}>
          <h3>Add a clothing item</h3>

          <label>Clothing name</label>
          <input
            value={name}
            onChange={e => setName(e.target.value)}
            placeholder="Example: Blue oversized shirt"
            required
          />

          <label>Category</label>
          <select value={type} onChange={e => setType(e.target.value)}>
            {categories.filter(c => c !== "All").map(c => (
              <option key={c}>{c}</option>
            ))}
          </select>

          <label>Colour</label>
          <input
            value={colour}
            onChange={e => setColour(e.target.value)}
            placeholder="Example: Blue"
          />

          <label>Upload clothing photo</label>
          <input type="file" accept="image/*" onChange={handleImage} required />

          {image && (
            <img className="upload-preview" src={image} alt="Clothing preview" />
          )}

          <div className="form-actions">
            <button type="submit" className="add-clothes-button">
              Save item
            </button>
            <button type="button" onClick={() => setShowForm(false)}>
              Cancel
            </button>
          </div>
        </form>
      )}

      <div className="closet-toolbar">
        <div className="closet-search">
          <Search size={18} />
          <input
            placeholder="Search your wardrobe..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>

        <select value={category} onChange={e => setCategory(e.target.value)}>
          {categories.map(c => <option key={c}>{c}</option>)}
        </select>
      </div>

      <div className="closet-count">
        {items.length} clothing items in your wardrobe
      </div>

      {filteredItems.length === 0 ? (
        <div className="closet-empty">
          <Shirt size={42} />
          <h3>Your wardrobe is waiting!</h3>
          <p>Add your first clothing item to get started.</p>
          <button className="add-clothes-button"
            onClick={() => setShowForm(true)}>
            <Plus size={17} /> Add your first item
          </button>
        </div>
      ) : (
        <div className="closet-grid">
          {filteredItems.map(item => (
            <div className="closet-item" key={item.id}>
              <img src={item.image} alt={item.name} />

              <div className="closet-item-info">
                <div>
                  <h3>{item.name}</h3>
                  <p>{item.category} · {item.colour || "Colour not specified"}</p>
                </div>

                <button onClick={() => deleteItem(item.id)}
                  title="Delete item">
                  <Trash2 size={17} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

    </div>
  );
}

export default MyCloset;
