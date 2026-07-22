import { motion } from "motion/react";
const Card = ({ style, text, image, title, containerRef, children }) => {
  return image && !text ? (
    <motion.img
      className="absolute w-15 cursor-grab"
      src={image}
      alt={`Draggable ${image.split("/").pop().replace(/\.[^/.]+$/, "")}`}
      style={style}
      whileHover={{ scale: 1.05 }}
      drag
      dragConstraints={containerRef}
      dragElastic={1}
      title={title}
    />
  ) : (
    <motion.div
      className="absolute px-1 py-4 text-xl text-center rounded-full ring ring-gray-700 font-extralight bg-storm w-[12rem] cursor-grab"
      style={style}
      whileHover={{ scale: 1.05 }}
      drag
      dragConstraints={containerRef}
      dragElastic={1}
      title={title}
    >
      {text || children}
    </motion.div>
  );
};

export default Card;
