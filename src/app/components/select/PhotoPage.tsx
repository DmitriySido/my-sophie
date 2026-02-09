import Image from "next/image";
import { useEffect, useState } from "react";


const photos = [
  "/images/1.jpg",
  "/images/2.jpg",
  "/images/3.jpg",
  "/images/4.jpg",
  "/images/5.jpg",
  "/images/6.jpg",
  "/images/7.jpg",
  "/images/8.jpg",
];

interface PhotoPAgeProps {
  setScreen: React.Dispatch<React.SetStateAction<number>>;
}


const PhotoPage: React.FC<PhotoPAgeProps> = ({ setScreen }) => {
  const [show, setShow] = useState(false);

  useEffect(() => {
    setTimeout(() => setShow(true), 100);
  }, []);

  return (
    <div className={`images-wrapper ${show ? "show" : ""}`}>
      {photos.map((src, index) => (
        <div
          key={index}
          className="image-item"
          style={{ transitionDelay: `${index * 0.1}s` }}
        >
          <Image
            src={src}
            alt={`Фото ${index + 1}`}
            fill
            sizes="130px"
            style={{ objectFit: "cover" }}
          />
        </div>
      ))}
    </div>
  );
};


export default PhotoPage;
