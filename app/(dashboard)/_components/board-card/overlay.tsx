import React from "react";

const Overlay = () => {
  return (
    <div className='pointer-events-none absolute inset-0 bg-zinc-950 opacity-0 group-hover:opacity-[0.08] transition-opacity duration-200' />
  );
};

export default Overlay;
