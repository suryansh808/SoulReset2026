
import img1 from "../assets/1.jpg"
import img2 from "../assets/2.jpg"
import img3 from "../assets/3.jpg"
import img4 from "../assets/4.jpg"
import img5 from "../assets/5.jpg"
import img6 from "../assets/6.jpg"

export default function Gallery() {
  const images = [
    `${img1}`,
     `${img2}`,
       `${img3}`,
     `${img4}`,
    `${img5}`,
   `${img6}`,
  ];

  return (
    <section className="py-20 md:py-28">
      <div className="max-w-7xl mx-auto px-6">
        
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Moments from the Journey
          </h2>
          <p className="text-lg text-gray-600">
            A visual snapshot of the sacred experience at the Sangam
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
          {images.map((src, index) => (
            <div
              key={index}
              className="overflow-hidden rounded-2xl shadow-sm hover:shadow-lg transition-all duration-300"
            >
              <img
                src={src}
                alt={`Soul Reset Gallery ${index + 1}`}
                className="w-full h-64 object-cover hover:scale-105 transition-transform duration-500"
              />
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
