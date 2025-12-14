import logoDark from "./logo-dark.svg";
import logoLight from "./logo-light.svg";
import { useState } from "react";

export function Welcome() {
  const [counter, setCounter] = useState(0);

  return (
    <main className="flex items-center justify-center pt-16 pb-4">
      <div className="flex-1 flex flex-col items-center gap-16 min-h-0">
        <header className="flex flex-col items-center gap-9">
          <div className="w-[500px] max-w-[100vw] p-4">
            <img
              src={logoLight}
              alt="React Router"
              className="block w-full dark:hidden"
            />
            <img
              src={logoDark}
              alt="React Router"
              className="hidden w-full dark:block"
            />
          </div>
        </header>
        <div className="max-w-[300px] w-full space-y-6 px-4">
          <button
            className="bg-blue-500 text-white p-2 rounded-md hover:bg-blue-600 cursor-pointer"
            onClick={() => setCounter(counter + 1)}
          >
            Click me
          </button>
          <p>Counter: {counter}</p>
        </div>
      </div>
    </main>
  );
}
