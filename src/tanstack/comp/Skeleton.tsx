import {motion, type Easing} from "framer-motion"

const loadingVariants = {
  animate: {
    rotate: 360,
    transition: {
      duration: 1,
      ease: 'linear' as Easing,
      repeat: Infinity,
    },
  },
};

const Skeleton = () => {
  return (
    <div className="flex justify-center items-center h-screen">
      <motion.div
        className="w-16 h-16 rounded-full border-4 border-gray-200 border-t-blue-500"
        variants={loadingVariants}
        animate="animate"
      />
    </div>
  );
};
export default Skeleton
