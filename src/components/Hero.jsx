const Hero = () => {
  return (
    <>
      <div className="px-4 mt-4">
        <div className="relative overflow-hidden rounded-xl bg-[#131b24]">
          <div
            className="flex min-h-[220px] flex-col gap-4 bg-cover bg-center bg-no-repeat items-start justify-center px-6 py-8"
            style={{
              backgroundImage:
                'linear-gradient(rgba(0, 0, 0, 0.4) 0%, rgba(0, 0, 0, 0.6) 100%), url("https://lh3.googleusercontent.com/aida-public/AB6AXuCcCA9b9dwJOtHGpcfaJf0MoEOC1pi1vrK0_w9k2AQw42a0Q00FzEvs7D-yHLyhCp3sBmTpUOabBaN2VvhFiZKcmZp4AnAIuQkOZiXVkwDrO2G5LxH6l6y3wW4Ipn7hm0OtBNLRJbeJvj4rZDFU3WWOnLQSRUQhMyq7r8182ZsesawZ8ZIl1o3RX_uOC4MCnuF6j7zwQoa12JS2tHattI9U7qKoSj-2gOZ6O5jmze-YKhOBXTv4JFm3eNjVmdxaSD6u-5tHr27Shjs")',
            }}
          >
            <div className="flex flex-col gap-1 max-w-[200px]">
              <span className="text-primary text-[10px] font-bold uppercase tracking-widest">
                Limited Edition
              </span>
              <h1 className="text-white text-2xl font-black leading-tight tracking-tight">
                Elevate Your Space
              </h1>
              <p className="text-gray-300 text-xs leading-relaxed">
                Discover the new curation of artisan-crafted furniture.
              </p>
            </div>

            <button className="flex items-center justify-center rounded-lg h-9 px-5 bg-primary text-white text-xs font-bold shadow-lg active:scale-95 transition-transform">
              Shop Now
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default Hero;
