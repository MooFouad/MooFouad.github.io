import Image from "next/image";
import shopEase from "@/assets/images/demoShopEase.webp";
import dataSync from "@/assets/images/demoDataSync.webp";
import cryptoWatch from "@/assets/images/demoCryptoWatch.webp";
import streamFlix from "@/assets/images/demoStreamFlix.webp";
import vidStream from "@/assets/images/demoVidStream.webp";

const demos = [
  { title: "ShopEase", description: "Online store demo", stack: "React · Tailwind CSS", image: shopEase, link: "https://shopper-ecommerce-two.vercel.app/" },
  { title: "DataSync", description: "Admin dashboard demo", stack: "React · Syncfusion", image: dataSync, link: "https://dashboard-one-teal.vercel.app/" },
  { title: "CryptoWatch", description: "Crypto price tracker", stack: "React · MUI", image: cryptoWatch, link: "https://beautiful-muffin-45a42f.netlify.app/" },
  { title: "StreamFlix", description: "Streaming interface clone", stack: "React · Firebase", image: streamFlix, link: "https://effortless-melomakarona-828453.netlify.app/" },
  { title: "VidStream", description: "Video platform clone", stack: "React · RapidAPI", image: vidStream, link: "https://classy-griffin-bde964.netlify.app/" },
];

export const EarlierWorkSection = () => (
  <section aria-labelledby="earlier-work" className="py-12 lg:py-16">
    <div className="container">
      <h2 id="earlier-work" className="font-serif text-2xl text-white/90">Earlier front-end work</h2>
      <ul className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-5">
        {demos.map((demo) => (
          <li key={demo.title}>
            <a
              href={demo.link}
              target="_blank"
              rel="noopener noreferrer"
              className="block h-full overflow-hidden rounded-xl border border-white/10 bg-gray-800/60 hover:border-white/30 transition-colors"
            >
              <Image src={demo.image} alt="" className="aspect-video w-full object-cover object-top" />
              <span className="block p-3">
                <span className="block text-sm font-semibold">{demo.title}</span>
                <span className="mt-1 block text-xs text-white/60">{demo.description}</span>
                <span className="mt-1 block text-xs text-white/60">{demo.stack}</span>
              </span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  </section>
);
