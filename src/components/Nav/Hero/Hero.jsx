// import "./Hero.css";
// import { FaCheckCircle } from "react-icons/fa";
// import hero from "../../../assets/hero.png";

// const Hero = () => {
//   return (
//     <section className="hero">
//       <div className="hero-left">
//         <h1>
//           Awesome App <br />
//           App Landing Template
//         </h1>

//         <p>
//           An awesome landing page template to showcase your app features,
//           screenshots, pricing, user testimonials and download links.
//         </p>

//         <div className="hero-list">
//           <div>
//             <FaCheckCircle className="check" />
//             <span>Amazing Design to Present Your App</span>
//           </div>

//           <div>
//             <FaCheckCircle className="check" />
//             <span>Fully Responsive and Powered by Bootstrap</span>
//           </div>

//           <div>
//             <FaCheckCircle className="check" />
//             <span>Very Easy to Customize and Setup</span>
//           </div>
//         </div>

//         <button>START EXPLORING</button>
//       </div>

//       <div className="hero-right">
//         <img src={hero} alt="hero" />
//       </div>
//     </section>
//   );
// };

// export default Hero;




// import "./Hero.css";
// import { FaCheckCircle } from "react-icons/fa";
// import phone from "../../../assets/hero.png";

// const Hero = () => {
//   return (
//     <section className="hero">

//       <div className="hero-left">

//         <h1>
//           Awesome App <br />
//           App Landing Template
//         </h1>

//         <p>
//           An awesome landing page template to showcase your app features,
//           screenshots, pricing, user testimonials and download links.
//         </p>

//         <div className="hero-list">

//           <div className="list-item">
//             <FaCheckCircle className="check" />
//             <span>Amazing Design to Present Your App</span>
//           </div>

//           <div className="list-item">
//             <FaCheckCircle className="check" />
//             <span>Fully Responsive and Powered by Bootstrap</span>
//           </div>

//           <div className="list-item">
//             <FaCheckCircle className="check" />
//             <span>Very Easy to Customize and Setup</span>
//           </div>

//         </div>

//         <button className="hero-btn">START EXPLORING</button>

//       </div>

//       <div className="hero-right">
//         <img src={phone} alt="Phone" className="phone-img" />
//       </div>

//     </section>
//   );
// };

// export default Hero;



import "./Hero.css";
import { FaCheckCircle } from "react-icons/fa";
import phone from "../../../assets/phoneimg.png";

const Hero = () => {
  return (
    <section className="hero">

      <div className="hero-left">

        <h1>
          Awesome App <br />
          App Landing Template
        </h1>

        <p>
          An awesome landing page template to showcase your app features,
          screenshots, pricing, user testimonials and download links.
        </p>

        <div className="hero-list">

          <div className="list">
            <FaCheckCircle className="check" />
            <span>Amazing Design to Present Your App</span>
          </div>

          <div className="list">
            <FaCheckCircle className="check" />
            <span>Fully Responsive and Powered by Bootstrap</span>
          </div>

          <div className="list">
            <FaCheckCircle className="check" />
            <span>Very Easy to Customize and Setup</span>
          </div>

        </div>

        <button className="hero-btn">
          START EXPLORING
        </button>

      </div>

      <div className="hero-right">
        <img src={phone} alt="Phone" className="phone-img" />
      </div>

    </section>
  );
};

export default Hero;