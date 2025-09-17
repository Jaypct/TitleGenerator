import { useState } from "react";
import { title } from "./data/titles";

type TitleItem = {
  source: string;
  title: string;
};

function App() {
  const [randomTitle, setRandomTitle] = useState<TitleItem | null>(null);

  function handleClick(): void {
    const random = title[Math.floor(Math.random() * title.length)];
    setRandomTitle(random);
  }
  return (
    <div className="h-screen flex flex-col items-center justify-center p-6 bg-[#212121] text-white">
      <div className="flex flex-col text-center gap-8 flex-1 justify-center items-center">
        <h1 className="text-xl font-bold">Research Title Generator</h1>
        <p>
          You can generate a research title here related on computer science
        </p>
        <button
          className="ring-1 ring-green-300 bg-green-300 rounded-md px-2 py-4 text-black"
          onClick={() => handleClick()}
        >
          Generate Title
        </button>
      </div>
      <div className="ring-1 ring-black flex-1 w-full flex flex-col items-center justify-center">
        <h1>Title: {randomTitle?.title}</h1>
        <p>Role:{randomTitle?.source}</p>
      </div>
    </div>
  );
}

export default App;
