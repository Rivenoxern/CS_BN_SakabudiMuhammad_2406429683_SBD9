export default function Home() {
  return (
    <main className="m-0 p-0 font-sans min-h-screen">
      
      {/* TOP SECTION: Logo */}
      <div className="bg-kopiko-dark pt-16 pb-12 px-16">
          <h1 className="text-white text-8xl font-black tracking-wide mb-2">Kopiko</h1>
          
          {/* The two decorative lines under the logo */}
          <div className="w-1/4 h-[3px] bg-white mb-2"></div>
          <div className="w-1/3 h-[3px] bg-white ml-24"></div>
      </div>

      {/* MIDDLE SECTION: Statistics */}
      <div className="bg-kopiko-mid py-20 px-16">
          <div className="flex justify-between items-start text-white text-center font-bold text-2xl">
              
              <div className="w-1/4">
                  <p className="text-4xl mb-4">30+</p>
                  <p>Korean TV show<br />starred</p>
              </div>
              
              <div className="w-1/4">
                  <p className="text-4xl mb-4">3+</p>
                  <p>Variants</p>
              </div>
              
              <div className="w-1/4">
                  <p className="text-4xl mb-4">100+</p>
                  <p>Produced</p>
              </div>
              
              <div className="w-1/4">
                  <p className="text-4xl mb-4">5+</p>
                  <p>Countries served</p>
              </div>

          </div>
      </div>

      {/* BOTTOM SECTION: Quotes */}
      <div className="bg-kopiko-light py-20 px-16 flex justify-between items-center">
          
          {/* Left text */}
          <div className="text-white font-serif text-2xl font-bold leading-relaxed w-1/3">
              Your favorite<br />korean actor<br />have tried this<br />(probably)
          </div>
          
          {/* Right text */}
          <div className="text-white font-serif text-6xl font-bold text-right tracking-wide">
              Best caffeine<br />you ever taste
          </div>

      </div>

    </main>
  );
}