import { useEffect, useMemo, useState } from "react";
import Header from "./components/Header.jsx";
import Home from "./pages/Home.jsx";
import Products from "./pages/Products.jsx";
import About from "./pages/About.jsx";
import Contact from "./pages/Contact.jsx";
import Admin from "./pages/Admin.jsx";
import ProductPageLayout from "./components/ProductPageLayout.jsx";
import { houses } from "./data/houses.js";

const getRoute = () => window.location.hash.replace("#", "") || "/";
const productsStorageKey = "shoreline-products";
const bookingsStorageKey = "shoreline-bookings";

const readStorage = (key, fallback) => {
  try {
    const stored = window.localStorage.getItem(key);
    return stored ? JSON.parse(stored) : fallback;
  } catch {
    return fallback;
  }
};

function App() {
  const [route, setRoute] = useState(getRoute);
  const [products, setProducts] = useState(() => readStorage(productsStorageKey, houses));
  const [bookings, setBookings] = useState(() => readStorage(bookingsStorageKey, []));
  const [searchFilters, setSearchFilters] = useState({
    location: "",
    bedrooms: ""
  });

  useEffect(() => {
    const handleRoute = () => setRoute(getRoute());
    window.addEventListener("hashchange", handleRoute);
    return () => window.removeEventListener("hashchange", handleRoute);
  }, []);

  useEffect(() => {
    window.localStorage.setItem(productsStorageKey, JSON.stringify(products));
  }, [products]);

  useEffect(() => {
    window.localStorage.setItem(bookingsStorageKey, JSON.stringify(bookings));
  }, [bookings]);

  const addProduct = (product) => {
    const fallbackImage = products[0]?.image || houses[0].image;
    setProducts((current) => [
      ...current.filter((item) => item.slug !== product.slug),
      {
        ...product,
        image: product.image.trim() || fallbackImage,
        location: product.location.trim() || "Kenya Coast"
      }
    ]);
  };

  const removeProduct = (slug) => {
    setProducts((current) => current.filter((product) => product.slug !== slug));
  };

  const addBooking = (booking) => {
    setBookings((current) => [
      {
        ...booking,
        id: window.crypto?.randomUUID?.() || `${Date.now()}-${booking.houseName}`,
        paymentStatus: "Pending"
      },
      ...current
    ]);
  };

  const updateBookingStatus = (id, paymentStatus) => {
    setBookings((current) =>
      current.map((booking) => (booking.id === id ? { ...booking, paymentStatus } : booking))
    );
  };

  const page = useMemo(() => {
    if (route === "/" || route === "/home") {
      return <Home filters={searchFilters} houses={products} onSearch={setSearchFilters} />;
    }
    if (route === "/products") {
      return <Products filters={searchFilters} houses={products} onSearch={setSearchFilters} />;
    }
    if (route === "/about") return <About />;
    if (route === "/contact") return <Contact />;
    if (route === "/admin") {
      return (
        <Admin
          bookings={bookings}
          onAddProduct={addProduct}
          onRemoveProduct={removeProduct}
          onUpdateBookingStatus={updateBookingStatus}
          products={products}
        />
      );
    }
    if (route.startsWith("/products/")) {
      const slug = route.replace("/products/", "");
      const house = products.find((product) => product.slug === slug);
      const existingBooking = bookings.find(
        (booking) => booking.houseSlug === slug || booking.houseName === house?.name
      );
      return house ? (
        <ProductPageLayout existingBooking={existingBooking} house={house} onBook={addBooking} />
      ) : (
        <Products filters={searchFilters} houses={products} onSearch={setSearchFilters} />
      );
    }
    return <Home filters={searchFilters} houses={products} onSearch={setSearchFilters} />;
  }, [bookings, products, route, searchFilters]);

  return (
    <>
      <Header route={route} />
      {page}
    </>
  );
}

export default App;
