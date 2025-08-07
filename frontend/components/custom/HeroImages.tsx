import Image from "next/image";

export default function HeroImages() {
  return (
    <div className="relative">
      <Image
        className="absolute bottom-20"
        src="/images/e-step.png"
        width={400}
        height={400}
        alt="heroImage"
      ></Image>

      <div className="flex flex-col justify-end items-center bg-white w-40 h-40 rounded-full py-4">
        <p>$11.00</p>
        <p>day</p>
      </div>
    </div>
  );
}
