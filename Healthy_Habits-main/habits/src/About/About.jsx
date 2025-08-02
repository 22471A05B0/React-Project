import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import "./About.css";

function About() {
  useEffect(() => {
    // Scroll to top of the page on component mount
    window.scrollTo(0, 0);
  }, []);
  return (
    <>
      <header>
        <div id="carouselExampleAutoplaying" className="carousel slide" data-bs-ride="carousel">
              <img
                src="https://media.licdn.com/dms/image/C4D12AQGYZpIBfF3aJA/article-cover_image-shrink_720_1280/0/1639585278899?e=2147483647&v=beta&t=mpdESLUTU1x7H7nScBndZvKAE5YAz6cdSMMKzgomuQo"
                height="30%"
                className="d-block w-100"
              />
        </div>
        <div className="text">
        <h3>The benefits of creating healthy habits</h3>
        <p>Establishing and maintaining healthy habits is not just about extending lifespan—it’s about enhancing the quality of your life. Each positive choice has a ripple effect, bringing many benefits and inspiring more changes. Here are some of the rewards of cultivating healthy habits</p>
        <div class="t"><ul>
           <b> Energy:</b> Through increased activity, you might experience improved stamina, enhanced immune response, and a decreased risk of chronic diseases like hypertension, diabetes, and heart conditions.
            </ul><ul>
            <b>Vitality:</b> Keeping hydrated, eating foods rich in antioxidants, and ensuring sufficient sleep can result in clearer skin, better posture, and more efficient metabolism.</ul>
            <ul>
            <b>Sharper cognitive abilities:</b> Activities like reading, puzzles, or learning a new skill help enhance memory and cognitive functions, reducing the risk of degenerative diseases like Alzheimer's disease.
            </ul><ul>
            <b>Handling stress:</b> Mindfulness practices and physical activities ensure better stress management. Over time, these habits can help develop resilience against unexpected emotional upheavals.
            </ul><ul>
            <b>Emotional balance:</b> Habits like meditation, adequate sleep, and social interactions can reduce the risk of mental health issues such as depression and anxiety.
        </ul><ul>
            <b>Improved relationships:</b> Being mentally and physically healthy often translates into better personal relationships. A balanced emotional state makes one more empathetic, patient, and understanding.
        </ul><ul>
            <b>Community engagement:</b> Healthy individuals often find more energy and enthusiasm to participate in community events, social gatherings, and group activities, enriching their social circle and experiences.
        </ul><ul>
            <b>Extended life span:</b> Multiple studies link healthy living with longevity. But more than just adding years to life, these habits ensure the added years are free from debilitating conditions.
        </ul><ul>
           <b> Richer daily experiences:</b> When you’re in good health, everyday experiences become more enjoyable. Simple pleasures like walking in a park, playing with kids, or indulging in a hobby become more meaningful and fulfilling.
        </ul><ul>
            Sounds like healthy habits are really the key to a wonderful life! So how do you begin to implement them? </ul>
            </div>
        </div>

        <div className="cards">
          <div className="card" style={{ width: "18rem" }}>
            <img
              className="card-img-top"
              src="https://www.heart.org/-/media/Images/Healthy-Living/Healthy-Eating/NutritionBasicshome.jpg"
              alt="Nutrition"
            />
            <div className="card-body">
              <h5 className="card-title">Nutrition</h5>
              <p className="card-text">Making small, simple changes to your overall eating pattern can help you and your family stay healthy. Learn the basics of good nutrition and making healthy food and drink choices.</p>
              <Link to="/Nutrition" className="btn btn-primary">Explore More </Link>
            </div>
          </div>
       

          <div className="card" style={{width:"18rem"}}>
            <img className="card-img-top"
            src="https://www.hindustantimes.com/ht-img/img/2023/05/21/1600x900/_0623df8a-ca39-11e9-9a71-0afbe126130e_1684645951004.jpg"
             alt="Card image cap"/>
             <div className="card-body">
              <h5 className="card-title">Mediatation</h5>
              <p className="card-text">Meditative practices fall into two broad categories: focused attention and open monitoring. With focused attention, you concentrate on one thing: counting, a mantra or an object.</p>
              <Link to="/Meditation" className="btn btn-primary"> Explore More</Link>
             </div>
          </div>
          <div>
          <div className="card" style={{width:"18rem"}}>
            <img className="card-img-top"
            src="https://d.newsweek.com/en/full/1890945/exercise.jpg"/>
            <div className="card-body">
              <h5 className="card-title">EXERCISE</h5>
              <p className="card-text">Exercising regularly, every day if possible, is the single most important thing you can do for your health. In the short term, exercise helps to control appetite, boost mood, and improve sleep.</p>
              <Link to="/Exercise" className="btn btn-primary">Explore More</Link>
            </div>
          </div>

          </div>
        </div>
      </header>


    </>
  );
}

export default About;
