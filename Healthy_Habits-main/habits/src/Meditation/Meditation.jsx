import React,{useEffect} from "react";
import "./Meditation.css";

const Meditation = () => {
  useEffect(() => {
    // Scroll to top of the page on component mount
    window.scrollTo(0, 0);
  }, []);
  return (
    <div>
      {/* Full-width image */}
      <div className="full-width">
        <img
          src="https://images5.alphacoders.com/718/thumb-1920-718872.jpg"
          alt="Healthy Eating"
          className="full-width-image"
        />
      </div>
      
        <h2 className="bf">Yoga</h2>
    

      {/* Section with 3 images side by side */}
      <div className="content-section">
        <div className="image-row">
          <div className="image-card">
            <img
              src="https://www.verywellfit.com/thmb/OCJ0c4qrmqcbol9G3XaqXUikNmI=/1500x1000/filters:no_upscale():max_bytes(150000):strip_icc()/Verywell-8-3567193-SeatedForward-986-598b66aa22fa3a0010d74535.jpg"
              alt="Image 1"
              className="side-image"
            />
            <h2>FORWARD BEND</h2>
            <p className="para">
            Forward bends are a vital category of yoga poses that focus on stretching the spine, hamstrings, and lower back. These poses encourage relaxation, improve flexibility, and provide a calming effect on the mind...
            </p>
          </div>
          <div className="image-card">
            <img
              src="https://www.fitsri.com/wp-content/uploads/2020/02/tree-pose-vriksasana.jpg"
              alt="Image 2"
              className="side-image"
            />
            <h2>TREE POSE</h2>
            <p className="para">Tree Pose (Vrikshasana)
            </p>
            <p className="para">

            The Tree Pose, or Vrikshasana, is a foundational standing balance pose in yoga. It represents the steadiness and rooted strength of a tree, helping to cultivate focus, stability, and a sense of inner peace.


            </p>
          </div>
          <div className="image-card">
            <img
              src="https://tse4.mm.bing.net/th?id=OIP.npH66bMcHR9Xgl-zMM7oEgHaE8&pid=Api&P=0&h=180"
              alt="Image 3"
              className="side-image"
            />
            <h2>TRIANGLE POSE</h2>
            <p className="para">
            Triangle Pose (Trikonasana)
            <p className="para">Triangle pose is a classic standing pose in yoga that promotes strength, flexibility, and balance. Its name comes from the triangular shape created by the body during the posture.</p>
            


            </p>
          </div>
        </div>


        <div className="image-row">
          <div className="image-card">
            <img
              src="https://zuda.b-cdn.net/wp-content/uploads/2023/02/warrior-pose.png"
              alt="Image 1"
              className="side-image"
            />
            <h2>WARRIOR POSE</h2>
            <p className="para">Warrior Pose (Virabhadrasana)
            </p>
            <p className="para">
            Warrior Pose, or Virabhadrasana, is a powerful standing posture in yoga that embodies strength, focus, and balance. Named after the mythical warrior Virabhadra, it symbolizes courage and determination.


            </p>
          </div>
          <div className="image-card">
            <img
              src="https://tse2.mm.bing.net/th?id=OIP.YZYEfkoCww4IDc8q2M3qDgHaF7&pid=Api&P=0&h=180"
              alt="Image 2"
              className="side-image"
            />
            <h2>TWISTING POSE</h2>
            <p className="para">Twisting Pose(Ardha Matsyendrasana)
            </p>
            <p className="para">
            Twisting poses in yoga involve rotating the spine and torso. These poses are excellent for improving flexibility, detoxifying the body, and stimulating internal organs.


            </p>
          </div>
          <div className="image-card">
            <img
              src="https://tse1.mm.bing.net/th?id=OIP.UZeTwGx8NGXl2dDgjWhDRAHaE8&pid=Api&P=0&h=180"
              className="side-image"
            />
            <h2>COBRA POSE</h2>
            <p className="para">Cobra Pose (Bhujangasana)
            </p>
            <p className="para">
            Cobra Pose (Bhujangasana) is a gentle backbend in yoga that stretches and strengthens the spine while opening the chest and improving flexibility. It is often included in sequences like the Sun Salutation (Surya Namaskar) to warm up the body.



            </p>
          </div>
        </div>
      
      </div>
    </div>
  );
};

export default Meditation;
