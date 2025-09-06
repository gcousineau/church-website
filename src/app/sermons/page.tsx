const SermonsPage = () => {
  const sermons = [
    {
      date: "August 31, 2025",
      iframe: `<iframe src="https://www.facebook.com/plugins/video.php?height=314&href=https%3A%2F%2Fwww.facebook.com%2FGloriaDeiTecumseh%2Fvideos%2F789049483627973%2F&show_text=false&width=560&t=0" width="560" height="314" style="border:none;overflow:hidden" scrolling="no" frameborder="0" allowfullscreen="true" allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share" allowFullScreen="true"></iframe>`
    },
    {
      date: "August 24, 2025",
      iframe: `<iframe src="https://www.facebook.com/plugins/video.php?height=314&href=https%3A%2F%2Fwww.facebook.com%2FGloriaDeiTecumseh%2Fvideos%2F771778445436944%2F&show_text=false&width=560&t=0" width="560" height="314" style="border:none;overflow:hidden" scrolling="no" frameborder="0" allowfullscreen="true" allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share" allowFullScreen="true"></iframe>`
    },
    {
      date: "August 17, 2025",
      iframe: `<iframe src="https://www.facebook.com/plugins/video.php?height=314&href=https%3A%2F%2Fwww.facebook.com%2FGloriaDeiTecumseh%2Fvideos%2F1048572524025289%2F&show_text=false&width=560&t=0" width="560" height="314" style="border:none;overflow:hidden" scrolling="no" frameborder="0" allowfullscreen="true" allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share" allowFullScreen="true"></iframe>`
    },
    {
      date: "August 10, 2025",
      iframe: `<iframe src="https://www.facebook.com/plugins/video.php?height=314&href=https%3A%2F%2Fwww.facebook.com%2FGloriaDeiTecumseh%2Fvideos%2F1119106213411785%2F&show_text=false&width=560&t=0" width="560" height="314" style="border:none;overflow:hidden" scrolling="no" frameborder="0" allowfullscreen="true" allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share" allowFullScreen="true"></iframe>`
    }
  ];

  return (
    <div className="bg-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="lg:text-center">
          <h2 className="text-base text-blue-600 font-semibold tracking-wide uppercase">Sermon Archives</h2>
          <p className="mt-2 text-3xl leading-8 font-extrabold tracking-tight text-gray-900 sm:text-4xl">
            Past Messages
          </p>
        </div>

        <div className="mt-12">
          <div className="space-y-10">
            {sermons.map((sermon, index) => (
              <div key={index} className="bg-gray-50 rounded-lg shadow-md overflow-hidden p-6">
                <h3 className="text-2xl font-bold text-gray-800">{sermon.date}</h3>
                <div className="mt-4" dangerouslySetInnerHTML={{ __html: sermon.iframe }} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SermonsPage;
