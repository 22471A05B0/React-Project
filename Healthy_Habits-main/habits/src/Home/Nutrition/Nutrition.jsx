import React, { useEffect } from "react";
import "./Nutrition.css";

const Nutrition = () => {
  useEffect(() => {
      // Scroll to top of the page on component mount
      window.scrollTo(0, 0);
    }, []);
  return (
    <div>
      {/* Full-width image */}
      <div className="full-width">
        <img
          src="https://as2.ftcdn.net/v2/jpg/04/40/94/19/1000_F_440941954_Ph5TJSJtBSYm752wgActumAqeUJSq4bb.jpg"
          alt="Healthy Eating"
          className="full-width-image"
        />
      </div>
      
        <h2 className="bf">BreakFast</h2>
    

      {/* Section with 3 images side by side */}
      <div className="content-section">
        <div className="image-row">
          <div className="image-card">
            <img
              src="https://images.immediate.co.uk/production/volatile/sites/30/2024/01/Cheese-omelette-45155e3.jpg?quality=90&webp=true&resize=300,272"
              alt="Image 1"
              className="side-image"
            />
            <h2>CHEESE OMLETE</h2>
            <p className="para">
            Rustle up a simple omelette for a quick and easy snack any time of day. Use mature cheddar for maximum cheesy flavour...
            </p>
          </div>
          <div className="image-card">
            <img
              src="https://images.immediate.co.uk/production/volatile/sites/30/2024/05/Protein-pancakes-with-banana-51e78bb.jpg?quality=90&webp=true&resize=300,272"
              alt="Image 2"
              className="side-image"
            />
            <h2>PANCAKES</h2>
            <p className="para">
            Add protein powder to these oat and banana pancakes for a filling breakfast. Serve stacked with a dollop of Greek yogurt...
            </p>
          </div>
          <div className="image-card">
            <img
              src="https://images.immediate.co.uk/production/volatile/sites/30/2022/11/Family-breakfast-station-ad843f9.jpg?quality=90&webp=true&resize=300,272"
              alt="Image 3"
              className="side-image"
            />
            <h2>BREAKFAST STATION</h2>
            <p className="para">
            Let the kids help to assemble this breakfast station sharing board before tucking in. It’s a great way to start a special day, such as Christmas Day...
            </p>
          </div>
        </div>


        <div className="image-row">
          <div className="image-card">
            <img
              src="https://images.immediate.co.uk/production/volatile/sites/30/2020/08/raspberry-almond-oat-breakfast-cookies-c76041a.jpg?quality=90&webp=true&resize=300,272"
              alt="Image 1"
              className="side-image"
            />
            <h2>HEALTHY COOKIES</h2>
            <p className="para">
            Grab a few of these energy-boosting healthy cookies for a quick breakfast, or offer as snacks to bridge the hunger gap before dinner...
            </p>
          </div>
          <div className="image-card">
            <img
              src="https://images.immediate.co.uk/production/volatile/sites/30/2023/11/Chocolate-orange-French-toast-3968d43.jpg?quality=90&webp=true&resize=300,272"
              alt="Image 2"
              className="side-image"
            />
            <h2>FRENCH TOAST</h2>
            <p className="para">
            Pair chocolate and zesty marmalade with panettone or challah for an indulgent Boxing Day brunch, or an easy dessert...
            </p>
          </div>
          <div className="image-card">
            <img
              src="https://images.immediate.co.uk/production/volatile/sites/30/2020/08/breakfast-burrito-b086548.jpg?quality=90&webp=true&resize=300,272"
              alt="Image 3"
              className="side-image"
            />
            <h2>BURRITO</h2>
            <p className="para">
            Fill a nutritious wholemeal wrap with lots of healthy breakfast ingredients to make this veggie burrito. We’ve included protein-rich eggs...

            </p>
          </div>
        </div>
      
      </div>
    </div>
  );
};

export default Nutrition;
