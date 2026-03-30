import React, { ReactNode } from "react";

const Section = ({
  children,
  title,
}: {
  children: ReactNode;
  title: string;
}) => {
  return (
    <div className="w-full overflow-hidden">
      <div className="mx-auto flex justify-center">
        <div className="bg-gray-800 rounded-full px-6 py-2 my-4 text-white">
          <h1>{title}</h1>
        </div>
      </div>
      <div className="min-h-100 bg-white">{children}</div>
    </div>
  );
};

export default Section;
