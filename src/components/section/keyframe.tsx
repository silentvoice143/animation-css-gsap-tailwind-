// import "./styles.css";

export default function Page() {
  return (
    <div className="w-full min-h-screen flex p-6 gap-10">
      {/* LEFT → ANIMATIONS */}
      <div className="w-1/2 flex flex-col gap-10 items-center justify-between py-10 border-r pr-6">
        {/* Bounce */}
        <div className="text-center">
          <h3 className="mb-4 font-semibold">Bounce Animation</h3>
          <div className="bounce-box mx-auto" />
        </div>

        {/* Loader */}
        <div className="text-center">
          <h3 className="mb-4 font-semibold">Loader Spinner</h3>
          <div className="loader mx-auto" />
        </div>

        {/* Fade */}
        <div className="text-center">
          <h3 className="mb-4 font-semibold">Fade-in Section</h3>
          <div className="fade-section opacity-0 animate-[fadeUp_0.8s_ease_forwards]">
            <p>This fades in smoothly</p>
          </div>
        </div>
      </div>

      {/* RIGHT → EXPLANATION */}
      <div className="w-1/2 flex flex-col gap-8 text-sm">
        {/* Bounce Explanation */}
        <div>
          <h3 className="font-semibold mb-2">Bounce Animation</h3>

          {/* CSS Way */}
          <pre className="bg-gray-100 p-4 rounded-lg overflow-auto">
            {`@keyframes bounce {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-40px); }
}

.bounce-box {
  animation: bounce 1s ease infinite;
}`}
          </pre>

          {/* Tailwind Way */}
          <pre className="bg-blue-50 p-4 rounded-lg overflow-auto mt-3">
            {`// Built-in Tailwind
<div class="animate-bounce" />

// Custom control
<div class="animate-[bounce_1s_ease-in-out_infinite]" />`}
          </pre>

          <p className="mt-2 text-gray-600">
            Tailwind provides <b>animate-bounce</b> by default. You can
            customize duration and easing using <b>animate-[...]</b>.
          </p>
        </div>

        {/* Loader Explanation */}
        <div>
          <h3 className="font-semibold mb-2">Loader Spinner</h3>

          {/* CSS Way */}
          <pre className="bg-gray-100 p-4 rounded-lg overflow-auto">
            {`@keyframes spin {
  to { transform: rotate(360deg); }
}

.loader {
  animation: spin 1s linear infinite;
}`}
          </pre>

          {/* Tailwind Way */}
          <pre className="bg-blue-50 p-4 rounded-lg overflow-auto mt-3">
            {`// Built-in Tailwind
<div class="animate-spin" />

// Custom speed
<div class="animate-[spin_2s_linear_infinite]" />`}
          </pre>

          <p className="mt-2 text-gray-600">
            Tailwind includes <b>animate-spin</b>. Use arbitrary values to
            control speed.
          </p>
        </div>

        {/* Fade Explanation */}
        <div>
          <h3 className="font-semibold mb-2">Fade-in / Fade-up</h3>

          {/* CSS Way */}
          <pre className="bg-gray-100 p-4 rounded-lg overflow-auto">
            {`@keyframes fadeUp {
  from {
    opacity: 0;
    transform: translateY(40px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.fade-section {
  animation: fadeUp 0.8s ease forwards;
}`}
          </pre>

          {/* Tailwind Way */}
          <pre className="bg-blue-50 p-4 rounded-lg overflow-auto mt-3">
            {`// Tailwind (custom animation)
<div class="opacity-0 animate-[fadeUp_0.8s_ease_forwards]" />

// Delay example
<div class="opacity-0 animate-[fadeUp_0.8s_ease_forwards] delay-200" />`}
          </pre>

          <p className="mt-2 text-gray-600">
            Tailwind uses <b>animate-[...]</b> for custom animations like
            fade-up. Combine <b>opacity</b> and <b>translateY</b> for modern UI
            effects.
          </p>
        </div>
      </div>
    </div>
  );
}
