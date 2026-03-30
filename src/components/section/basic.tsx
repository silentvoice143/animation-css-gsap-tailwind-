export default function BasicAnimation() {
  return (
    <div className="w-full min-h-screen flex p-6 gap-10">
      {/* LEFT SIDE → Animations */}
      <div className="w-1/2 flex flex-col gap-10 items-center justify-between py-10 border-r pr-6">
        {/* Button */}
        <button
          className="px-6 py-3 
            bg-blue-500 text-white 
            rounded-lg cursor-pointer
            transition-transform duration-300 ease-out
            hover:scale-110 active:scale-95"
        >
          Hover Me
        </button>

        {/* Card */}
        <div
          className="w-64 p-5 
            bg-white rounded-xl
            shadow-md
            transition-all duration-300 ease-out
            hover:-translate-y-2.5 hover:shadow-2xl"
        >
          <h3 className="font-semibold">Card Title</h3>
          <p>This card lifts on hover.</p>
        </div>

        {/* Image Zoom */}
        <div className="w-72 h-60 overflow-hidden rounded-lg group">
          <img
            src="https://picsum.photos/400/300"
            alt="demo"
            className="h-full w-full object-cover 
              transition-transform duration-500 ease-out
              group-hover:scale-110"
          />
        </div>

        {/* Color Change */}
        <div
          className="px-4 py-3 rounded-lg 
            bg-blue-400 text-white 
            transition-all duration-500 
            hover:bg-black"
        >
          <h3>Hover Me</h3>
          <p>Smooth color transition</p>
        </div>
      </div>

      {/* RIGHT SIDE → Explanation */}
      <div className="w-1/2 flex flex-col gap-8 text-sm">
        {/* Button */}
        <div>
          <h3 className="font-semibold mb-2">Button Animation</h3>

          {/* CSS */}
          <pre className="bg-gray-100 p-4 rounded-lg overflow-auto">
            {`button {
  transition: transform 0.3s ease;
}

button:hover {
  transform: scale(1.1);
}

button:active {
  transform: scale(0.95);
}`}
          </pre>

          {/* Tailwind */}
          <pre className="bg-blue-50 p-4 rounded-lg overflow-auto mt-3">
            {`<button class="
  transition-transform duration-300 ease-out
  hover:scale-110 
  active:scale-95
" />`}
          </pre>

          <p className="mt-2 text-gray-600">
            Uses <b>scale()</b> for interaction feedback. Tailwind simplifies
            transitions into utility classes.
          </p>
        </div>

        {/* Card */}
        <div>
          <h3 className="font-semibold mb-2">Card Lift Effect</h3>

          {/* CSS */}
          <pre className="bg-gray-100 p-4 rounded-lg overflow-auto">
            {`.card {
  transition: all 0.3s ease;
}

.card:hover {
  transform: translateY(-10px);
  box-shadow: 0 20px 30px rgba(0,0,0,0.2);
}`}
          </pre>

          {/* Tailwind */}
          <pre className="bg-blue-50 p-4 rounded-lg overflow-auto mt-3">
            {`<div class="
  transition-all duration-300
  hover:-translate-y-2.5 
  hover:shadow-2xl
" />`}
          </pre>

          <p className="mt-2 text-gray-600">
            Combines <b>translateY</b> and <b>shadow</b> to create depth and
            movement.
          </p>
        </div>

        {/* Image Zoom */}
        <div>
          <h3 className="font-semibold mb-2">Image Zoom</h3>

          {/* CSS */}
          <pre className="bg-gray-100 p-4 rounded-lg overflow-auto">
            {`.container {
  overflow: hidden;
}

.container:hover img {
  transform: scale(1.1);
  transition: transform 0.5s ease;
}`}
          </pre>

          {/* Tailwind */}
          <pre className="bg-blue-50 p-4 rounded-lg overflow-auto mt-3">
            {`<div class="group overflow-hidden">
  <img class="
    group-hover:scale-110 
    transition-transform duration-500
  " />
</div>`}
          </pre>

          <p className="mt-2 text-gray-600">
            Uses <b>group-hover</b> so parent controls child animation.
          </p>
        </div>

        {/* Color Change */}
        <div>
          <h3 className="font-semibold mb-2">Color Transition</h3>

          {/* CSS */}
          <pre className="bg-gray-100 p-4 rounded-lg overflow-auto">
            {`.box {
  background: blue;
  transition: all 0.5s ease;
}

.box:hover {
  background: black;
}`}
          </pre>

          {/* Tailwind */}
          <pre className="bg-blue-50 p-4 rounded-lg overflow-auto mt-3">
            {`<div class="
  transition-all duration-500
  hover:bg-black
" />`}
          </pre>

          <p className="mt-2 text-gray-600">
            Smooth color transitions using <b>transition</b> utilities.
          </p>
        </div>
      </div>
    </div>
  );
}
