import "../styles/dashboardCards.scss";

const DashboardCards = () => {
  const cards = [
  { title: "Users", value: "2,453", icon: "/images/icon.jpg" },
  { title: "Active Users", value: "2,453", icon: "/images/icon-2.png" },
  { title: "Users with Loans", value: "12,453", icon: "/images/icon-3.jpg" },
  { title: "Users with Savings", value: "102,453", icon: "/images/icon-4.jpg" },
];


  return (
    <> 
    <h2 className="cards-header"> Users </h2>
    <div className="cards-container">
      {cards.map((card, index) => (
        <div className="card" key={index}>
         <img src={card.icon} alt="icon" className="card-icon" />
          <p className="card-title">{card.title}</p>

          <h3 className="card-value">{card.value}</h3>
        </div>
      ))}
    </div>
    </>
  );
};

export default DashboardCards;
