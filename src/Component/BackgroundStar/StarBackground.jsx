
const stars = Array.from({ length: 70 }, (_, i) => ({
  id: i,
  left: `${(i * 37.7) % 100}%`,
  top: `${(i * 61.3) % 100}%`,
  delay: `${(i * 0.37) % 5}s`,
  duration: `${12 + ((i * 0.23) % 10)}s`,
  size: `${1 + (i % 2)}px`,
}));

const StarBackground = () => {
  return (
    <div className="star-background" aria-hidden="true">
      {stars.map((star) => (
        <span
          key={star.id}
          className="star"
          style={{
            left: star.left,
            top: star.top,
            animationDelay: star.delay,
            animationDuration: star.duration,
            width: star.size,
            height: star.size,
          }}
        />
      ))}
    </div>
  );
};

export default StarBackground;
