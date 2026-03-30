import axios from '../api/axiosConfig';
import React, { useEffect, useState } from "react";
import "../styles/browseRestaurants.css";
import CartDropdown from "../components/CartDropdown";
import AreaCard from '../components/AreaCard';
const areaImages = {
    Bodakdev: "https://images.pexels.com/photos/466685/pexels-photo-466685.jpeg",
    Navrangpura: "https://images.pexels.com/photos/3586966/pexels-photo-3586966.jpeg",
    Satellite: "https://images.pexels.com/photos/3586964/pexels-photo-3586964.jpeg",
    Vastrapur: "https://images.pexels.com/photos/2983101/pexels-photo-2983101.jpeg",
};

const defaultImage =
    "https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg";
const BrowseRestaurants = () => {
    const [areas, setAreas] = useState([]);
    const [cart, setCart] = useState(null);

    const contextPath = "http://localhost:8080";

    useEffect(() => {
        axios.get(`${contextPath}/customer/getAreas`)
            .then((res) => setAreas(res.data.data))
            .catch((err) => console.error(err));
    }, []);

    const loadCart = async () => {
        try {
            const res = await axios.get(`${contextPath}/customer/cart/view`);
            setCart(res.data.data);
        } catch (err) {
            console.error(err);
        }
    };
    useEffect(() => {
        loadCart();
        const interval = setInterval(loadCart, 30000);
        return () => clearInterval(interval);
    }, []);

    return (
        <div className="browse-page">

            <div className="top-bar">
                <div>
                    <h2>Browse Restaurants</h2>
                    <p>Select your area</p>
                </div>

                <div className="cart-container">
                    <CartDropdown cart={cart} />
                </div>
            </div>

            <div className="grid">
                {areas.map((area) => (
                    <AreaCard
                        key={area}
                        area={area}
                        image={areaImages[area.trim()] || defaultImage}
                        onClick={() =>
                            (window.location.href = `/area-restaurants?area=${area}`)
                        }
                    />
                ))}
            </div>
        </div>
    );
}

export default BrowseRestaurants