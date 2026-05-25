interface BannerProps {
  buttonText: string;
  handleOnClick: () => void;
}

const Banner = ({ buttonText, handleOnClick }: BannerProps) => (
  <div className="mb-4">
    <h1 className="font-extrabold tracking-tight leading-none text-shadow">
      <span className="text-gray-100 text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl">
        Coffee
      </span>
      <span className="block sm:inline text-cyan-300 text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl sm:pl-3">
        Masters
      </span>
    </h1>
    <p className="mt-4 text-base sm:text-xl md:text-2xl text-gray-200 text-shadow max-w-lg leading-relaxed">
      Discover the best local cafés near you
    </p>
    <div className="mt-6 sm:mt-8">
      <button className="btn-primary w-full sm:w-auto" onClick={handleOnClick}>
        {buttonText}
      </button>
    </div>
  </div>
);

export default Banner;
