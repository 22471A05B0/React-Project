import React, { useState,useEffect } from "react";
import Slider from "react-slick";
import './Home.css'; // Import custom CSS

// Dummy habit data
const habits = [
  { id: 1, name: "Drink Water", completed: false },
  { id: 2, name: "Morning Exercise", completed:false },
  { id: 3, name: "Read a Book", completed: false },
  { id:4, name:"Eat Fruits",completed:false},
  { id:5, name:"Limit Screen Time",completed:false},
  { id:6, name:"Enjoy nature",completed:false},

];

const Home = () => {
  useEffect(() => {
        // Scroll to top of the page on component mount
        window.scrollTo(0, 0);
      }, []);
  // Array of slides with corresponding text
  const slides = [
    {
      text: "Healthy habits thrive on positive reinforcement. When a behavior leads to a reward (e.g., feeling energized after exercise), it is more likely to be repeated.Setting small, achievable goals and celebrating progress strengthens the likelihood of sustaining habits.",
      image: "https://aspartame.org/wp-content/uploads/2015/10/AdobeStock_103489163.jpeg",
      alt: "Diverse community gathering",
    },
    {
      text: "Maintaining a balance between healthy and unhealthy foods is crucial for a sustainable and enjoyable diet. While it is important to prioritize nutritious foods, occasional indulgence in less healthy options is acceptable. This approach allows for flexibility and prevents feelings of restriction, which can often lead to overeating.",
      image: "https://img.freepik.com/premium-photo/healthy-lifestyle-proper-nutrition-diet-health-support-good-food-exercise-striving-fitness-heart-sports-gym-motivation-good-mood-attitude-habits-vegetables-fruits_771426-4972.jpg",
      alt: "Collaboration for social good",
    },
    {
      text: "Fruits and vegetables are essential components of a healthy diet, providing a rich array of nutrients that support overall well-being. They are nature's powerhouses, offering vitamins, minerals, antioxidants, and fiber that promote physical and mental health. Incorporating a variety of fruits and vegetables into daily meals is not only beneficial for health but also adds color, flavor, and diversity to our diet.",
      image: "https://cellercalmarino.com/wp-content/uploads/2020/05/thumbnail.jpg",
      alt: "Community event with people of all ages",
    },
    {
      text: "Despite their importance, many people do not consume enough fruits and vegetables. This can be due to busy lifestyles, limited access, or a lack of awareness about their benefits. Solutions: Incorporate fruits and vegetables into snacks, such as carrot sticks or apple slices. Experiment with recipes to make them more appealing. Support local farmers and markets to access fresh produce.",
      image: "https://blog.myfitnesspal.com/wp-content/uploads/2017/12/Essential-Guide-to-Healthy-Eating-2.png",
      alt: "Community project and volunteers",
    },
    {
      text: "The human body operates optimally when provided with the right inputs: Proper nutrition fuels cellular functions and energy production. Regular physical activity enhances cardiovascular health and releases endorphins, improving mood. Adequate sleep restores the brain and body, regulating hormones and cognitive functions.",
      image: "https://www.filmmakersacademy.com/wp-content/uploads/2022/09/YTT-Healthy-Habits-1030x579.jpg",
      alt: "Person celebrating a community achievement",
    },
    {
      text: "Healthy foods are those that are rich in essential nutrients such as vitamins, minerals, proteins, healthy fats, and complex carbohydrates. In contrast, unhealthy foods are those that are high in calories but low in nutritional value. They are often loaded with unhealthy fats, excessive sugar, and salt, making them appealing in taste but harmful to the body.",
      image: "https://polishprofessionalwomen.com/wp-content/uploads/2017/01/image3-1.jpg",
      alt: "People laughing and connecting in a community",
    },
  ];

  // State to track the current slide index
  const [currentSlide, setCurrentSlide] = useState(0);
  const [habitList, setHabitList] = useState(habits); // Habit list state

  // Toggle habit completion
  const toggleHabit = (id) => {
    setHabitList((prevHabits) =>
      prevHabits.map((habit) =>
        habit.id === id ? { ...habit, completed: !habit.completed } : habit
      )
    );
  };

  const settings = {
    dots: true, // Show navigation dots
    infinite: true, // Infinite scrolling
    speed: 500, // Transition speed
    slidesToShow: 1, // Show one slide at a time
    slidesToScroll: 1, // Scroll one slide at a time
    autoplay: true, // Enable autoplay
    autoplaySpeed: 3000, // Autoplay speed (3 seconds)
    arrows: false, // Hide arrows for a cleaner look
    beforeChange: (_, next) => setCurrentSlide(next), // Update the current slide index before the change
  };

  return (
    <div>
      <div className="carousel-container">
        <Slider {...settings}>
          {slides.map((slide, index) => (
            <div className="carousel-slide" key={index}>
              <img src={slide.image} alt={slide.alt} className="carousel-image" />
            </div>
          ))}
        </Slider>

        {/* Display the text corresponding to the current slide */}
        <div className="carousel-text">
          <h3 style={{fontSize:"15px"}}>{slides[currentSlide].text}</h3>
        </div>
      </div>

      {/* Habit Tracker Section */}
      <section className="habit-tracker">
        <h2>Your Habits</h2>
        <div className="habit-list">
          {habitList.map((habit) => (
            <div 
              key={habit.id}
              className={`habit-card ${habit.completed ? "completed" : "not-completed"}`}
            >
              <h3>{habit.name}</h3>
              <button onClick={() => toggleHabit(habit.id)}>
                {habit.completed ? "Undo" : "Mark as Done"}
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Dashboard Overview */}
      <section className="dashboard">
        <h2>Dashboard Overview</h2>
        <div className="stats">
          <div className="stat-card">
            <h3>{habitList.filter((habit) => habit.completed).length}</h3>
            <p>Habits Completed Today</p>
          </div>
          <div className="stat-card">
            <h3>{habitList.length}</h3>
            <p>Total Habits</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;