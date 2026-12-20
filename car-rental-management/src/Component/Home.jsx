import { useNavigate } from "react-router-dom";
import { Button } from "primereact/button";
import { Carousel } from "primereact/carousel";
import { Card } from "primereact/card";
import '../Style/home-style.css'
import { useSelector } from 'react-redux';
import { Bold } from "lucide-react";

export const Home = () => {
  const navigate = useNavigate();
  const user = useSelector(state => state.user);

  const signIn = () => {
    navigate(`/signIn`);
  };

  const cars = [
    { name: "Toyota Corolla", image: "http://localhost:3000/1.png" },
    { name: "Ford Mustang", image: "http://localhost:3000/2.png" },
    { name: "BMW X5", image: "http://localhost:3000/3.png" }
  ];

  const carTemplate = (car) => (
    <div className="car-item" style={{ maxWidth: '20rem' }}>
      <img src={car.image} alt={car.name} />
      <h3>{car.name}</h3>
    </div>
  );

  return (
    <div className="home-container">
      <div className="car-logo">
        {/* ניתן להוסיף לוגו אם נדרש */}
      </div>
      <Carousel value={cars} itemTemplate={carTemplate} numVisible={1} numScroll={1} circular autoplayInterval={3000} />
      <div className="promo-section">
        <Card  className="right-align" title="הזדמנות ייחודית לחורף" subTitle="השכרה למשך שבוע ויותר">
          <p>הזמינו כעת ותיהנו ממחירים משתלמים במיוחד לחורף הקרוב.</p>
        </Card>
        <Card className="right-align" title="אמצע שבוע אידיאלי" subTitle="השכרה מיום שני עד חמישי">
          <p>החופשה המושלמת מתחילה במחיר נגיש במיוחד!</p>
        </Card>
      </div>

      <div className="advertisement-container">
        <div className="advertisement-header">היתרונות שלנו</div>
        <div className="advertisement-content">
          <p>✔ מחירים משתלמים ובלי הפתעות</p>
          <p>✔ שירות לקוחות זמין 24/6</p>
          <p>✔ מגוון רחב של רכבים ואופציות</p>
        </div>
      </div>

      {!user.token &&
        <Button label="התחברות / הרשמה" icon="pi pi-user" className="p-button-raised p-button-rounded sign-in-btn" onClick={signIn} />}
    </div>
  );
};
