import Image from "next/image";

export function Footer() {
  return (
    <footer className="w-full bg-black text-white ">
      {/* MAIN FOOTER */}
      <div className="w-full flex justify-between px-8 py-10 max-w-6xl mx-auto">
        {/* LEFT LINKS */}
        <div className="space-y-3 text-sm leading-6">
          <p>
            <span className="font-bold">CodePen</span>{" "}
            <a href="#" className="hover:underline">
              About
            </a>{" "}
            <a href="#" className="hover:underline">
              Blog
            </a>{" "}
            <a href="#" className="hover:underline">
              Podcast
            </a>{" "}
            <a href="#" className="hover:underline">
              Documentation
            </a>{" "}
            <a href="#" className="hover:underline">
              Support
            </a>{" "}
            <a href="#" className="hover:underline">
              Advertise
            </a>
          </p>

          <p>
            <span className="font-bold">For</span>{" "}
            <a href="#" className="hover:underline">
              Teams
            </a>{" "}
            <a href="#" className="hover:underline">
              Education
            </a>{" "}
            <a href="#" className="hover:underline">
              Privacy
            </a>{" "}
            <a href="#" className="hover:underline">
              Embeds
            </a>{" "}
            <a href="#" className="hover:underline">
              Asset Hosting
            </a>
          </p>

          <p>
            <span className="font-bold">Social</span>{" "}
            <a href="#" className="hover:underline">
              YouTube
            </a>{" "}
            <a href="#" className="hover:underline">
              Bluesky
            </a>{" "}
            <a href="#" className="hover:underline">
              Instagram
            </a>{" "}
            <a href="#" className="hover:underline">
              Mastodon
            </a>
          </p>

          <p>
            <span className="font-bold">Community</span>{" "}
            <a href="#" className="hover:underline">
              Spark
            </a>{" "}
            <a href="#" className="hover:underline">
              Challenges
            </a>{" "}
            <a href="#" className="hover:underline">
              Topics
            </a>{" "}
            <a href="#" className="hover:underline">
              Code of Conduct
            </a>
          </p>
        </div>

        {/* RIGHT LOGO */}
        <div className="text-right text-sm leading-6">
          <Image
            src="/logo.svg"
            alt="Logo"
            width={120}
            height={120}
            className="mx-auto mb-2 brightness-200"
          />

          <p className="text-white/60">©2025 Pencode</p>
          <p className="italic text-white/40 text-xs">
            Demo or it didnt happen.
          </p>

          <div className="text-xs mt-1">
            <a href="#" className="hover:underline">
              Terms of Service
            </a>
            {" · "}
            <a href="#" className="hover:underline">
              Privacy Policy
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
