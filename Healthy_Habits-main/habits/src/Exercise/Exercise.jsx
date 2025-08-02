import React,{useEffect} from "react";
import "./Exercise.css";

const Exercise = () => {
  useEffect(() => {
      // Scroll to top of the page on component mount
      window.scrollTo(0, 0);
    }, []);
  return (
    <div>
      {/* Full-width image */}
      <div className="full-width">
        <img
          src="https://cdn.pixabay.com/photo/2017/08/06/12/52/woman-2592247_1280.jpg"
          alt="Healthy Eating"
          className="full-width-image"
        />
      </div>
      
        <h2 className="bf">EXERCISE</h2>
    

      {/* Section with 3 images side by side */}
      <div className="content-section">
        <div className="image-row">
          <div className="image-card">
            <img
              src="https://tse2.mm.bing.net/th?id=OIP.C0l-KGkQ0JpCV2i_QAbC_gHaEo&pid=Api&P=0&h=180"
              alt="Image 1"
              className="side-image"
            />
            <h2>RUNNING</h2>
            <p className="para">
            Rustle up a simple omelette for a quick and easy snack any time of day. Use mature cheddar for maximum cheesy flavour...
            </p>
          </div>
          <div className="image-card">
            <img
            src="https://tse2.mm.bing.net/th?id=OIP.ThV0xTZb2ISSZaym8-ukoAHaEz&pid=Api&P=0&h=180"   
                       alt="Image 2"
              className="side-image"
            />
            <h2>CYCLING</h2>
            <p className="para">
            Add protein powder to these oat and banana pancakes for a filling breakfast. Serve stacked with a dollop of Greek yogurt...
            </p>
          </div>
          <div className="image-card">
            <img
            src="https://tse2.mm.bing.net/th?id=OIP.WDur6Rip3pYnqt_9Ln6ougAAAA&pid=Api&P=0&h=180"
                          alt="Image 3"
              className="side-image"
            />
            <h2>DANCING</h2>
            <p className="para">
            Let the kids help to assemble this breakfast station sharing board before tucking in. It’s a great way to start a special day, such as Christmas Day...
            </p>
          </div>
        </div>


        <div className="image-row">
          <div className="image-card">
            <img
            src="https://tse3.mm.bing.net/th?id=OIP.JOSQHdRE-kddxhiDbK1M0QHaFj&pid=Api&P=0&h=180"              alt="Image 1"
              className="side-image"
            />
            <h2>SWIMMING</h2>
            <p className="para">
            Grab a few of these energy-boosting healthy cookies for a quick breakfast, or offer as snacks to bridge the hunger gap before dinner...
            </p>
          </div>
          <div className="image-card">
            <img
            src="https://tse1.mm.bing.net/th?id=OIP.TQd73ag_0yxBBczYB7RFwgHaE8&pid=Api&P=0&h=180"              alt="Image 2"
              className="side-image"
            />
            <h2>PUSHUPS</h2>
            <p className="para">
            Pair chocolate and zesty marmalade with panettone or challah for an indulgent Boxing Day brunch, or an easy dessert...
            </p>
          </div>
          <div className="image-card">
            <img
           src="https://tse2.mm.bing.net/th?id=OIP.2FAgR-zYjemstStjDcOIZwHaFZ&pid=Api&P=0&h=180"              alt="Image 3"
              className="side-image"
            />
            <h2>LUNGES</h2>
            <p className="para">
            Fill a nutritious wholemeal wrap with lots of healthy breakfast ingredients to make this veggie burrito. We’ve included protein-rich eggs...

            </p>
          </div>
        </div>
      
      </div>
    </div>
  );
};

export default Exercise;
