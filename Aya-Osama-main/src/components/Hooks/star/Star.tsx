const Star = ({ className }: { className: string }) => {
  return (
    <>
      <div
        className={`z-1000 absolute opacity-100 md:w-[400px] h-[400px] w-[300px] md:h-[300px] ${className}`}
      >
        <img
          src={
            "/assets/images/desig/star.png"
          }
          alt="star"
        />
      </div>
    </>
  );
};

export default Star;
