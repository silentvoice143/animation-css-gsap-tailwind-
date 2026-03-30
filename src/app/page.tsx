import Image from "next/image";

import Section from "@/components/section";
import Keyframe from "@/components/section/keyframe";
import BasicAnimation from "@/components/section/basic";

export default function page() {
  return (
    <div className="min-h-dvh w-full overflow-x-hidden">
      <Section title="Basic Animations">
        <BasicAnimation />
      </Section>
      <Section title="Real Animations with @keyframes">
        <Keyframe />
      </Section>
    </div>
  );
}
