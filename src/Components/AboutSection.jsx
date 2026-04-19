import { Code, User, Briefcase } from "lucide-react";
import TitleSection from "./TitleSection";
import { useEffect } from "react";

export default function AboutSection() {
  useEffect(() => {
    document.title = "About Me";
  }, []);
  return (
    <section id="about" className="py-20 px-4 bg-background">
      <div className="container mx-auto max-w-5xl">
        <TitleSection title="About" highlight="Me" />
        <div className=" grid gap-12 grid-cols-1 md:grid-cols-2 items-center">
          {/* LEFT SIDE */}
          <div className="space-y-6">
            <h3 className="text-2xl font-semibold">
              Passionate Frontend Developer & Tech Enthusiast
            </h3>

            <p className="text-muted-foreground max-w-2xl">
              With 1 year of experience in frontend development, I specialize in
              creating responsive, user-friendly, and performant web interfaces
              using modern technologies.
            </p>

            <p className="text-muted-foreground max-w-2xl">
              I’m passionate about building elegant solutions to complex
              problems, and I continuously learn HTML, CSS, JavaScript, React,
              and Next.js to stay updated with the ever-evolving web landscape.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 pt-4 justify-center">
              <a href="#contact" className="cosmic-button ">
                Get In Touch
              </a>

              <a
                href="/public/Omnia-Ibrahim-Accountant-Resume.pdf"
                download="/public/Omnia-Ibrahim-Accountant-Resume.pdf"
                className="px-6 py-2 rounded-full border border-primary text-primary hover:bg-primary/10 transition-colors duration-300"
              >
                Download CV
              </a>
            </div>
          </div>

          {/* RIGHT SIDE */}
          <div className="space-y-6">
            {/* Card 1 */}
            <div
              className=" gradient-border flex items-start gap-4 p-6 rounded-xl bg-card shadow-sm
                        card-hover "
            >
              <div className=" rounded-full p-3 bg-primary/10 ">
                <Code className=" h-6 w-6 text-primary" />
              </div>

              <div className="text-left">
                <h4 className="text-lg font-semibold">Frontend Development</h4>
                <p className="text-muted-foreground mt-1">
                  Building responsive and interactive user interfaces using
                  modern web technologies.
                </p>
              </div>
            </div>
            {/* Card 2 */}
            <div
              className=" gradient-border flex items-start gap-4 p-6 rounded-xl bg-card shadow-sm
                        card-hover "
            >
              <div className=" rounded-full p-3 bg-primary/10 ">
                <User className=" h-6 w-6 text-primary" />
              </div>

              <div className="text-left">
                <h4 className="text-lg font-semibold"> UI Design </h4>
                <p className="text-muted-foreground mt-1">
                  Creating intuitive and user-friendly interfaces that deliver a
                  seamless user experience across all devices.
                </p>
              </div>
            </div>

            {/* Card 3 */}
            <div
              className=" gradient-border flex items-start gap-4 p-6 rounded-xl bg-card shadow-sm
                        card-hover "
            >
              <div className=" rounded-full p-3 bg-primary/10 ">
                <Briefcase className=" h-6 w-6 text-primary" />
              </div>

              <div className="text-left">
                <h4 className="text-lg font-semibold"> Modern Web Solutions</h4>
                <p className="text-muted-foreground mt-1">
                  Crafting efficient and high-performance user experiences using
                  the latest tools and best practices.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
