/** Portfolio entries shown on the Work page. Keep project copy and links here. */
export interface ProjectRecord {
  title: string;
  liveUrl: string;
  repositoryUrl?: string;
  categories: readonly string[];
  description: string;
}

export const projectRecords: readonly ProjectRecord[] = [
  {
    title: "Omkar's Portfolio",
    liveUrl: "https://omkar-dev-portfolio.vercel.app/",
    repositoryUrl: "https://github.com/Omkarkumbhar47/portfolio-website-nextjs",
    categories: ["Websites", "Portfolio"],
    description:
      "A high-performance personal portfolio website built with Next.js and TypeScript to showcase projects, experience, and technical skills with responsive design and optimized deployment.",
  },
  {
    title: "3D Viewer",
    liveUrl: "https://3dinspect.vercel.app/",
    repositoryUrl: "https://github.com/Omkarkumbhar47/3D-Viewer",
    categories: ["Websites", "Tools"],
    description:
      "An interactive web-based 3D model viewer built during my Software Internship at Noitavonne. Developed using React Three Fiber and Three.js, this tool allows users to load, rotate, zoom, and explore 3D models directly in the browser. The project strengthened my skills in WebGL rendering, performance optimization, and modern frontend architecture.",
  },
  {
    title: "Obys agency Clone",
    liveUrl: "https://omkarkumbhar47.github.io/obys-agency-animation-clone/",
    repositoryUrl: "https://github.com/Omkarkumbhar47/obys-agency-animation-clone",
    categories: ["Websites", "Design"],
    description:
      "A modern agency-style landing page built to master advanced animation techniques including smooth scrolling, scroll-triggered animations, and interactive UI transitions.",
  },
  {
    title: "Pravin's Portfolio [Freelancing Project]",
    liveUrl: "https://pravin-s-portfolio.vercel.app/",
    repositoryUrl: "https://github.com/Omkarkumbhar47/3d-artist-portfolio",
    categories: ["Websites", "Portfolio"],
    description:
      "A modern and visually engaging portfolio website for a professional 3D Artist and Animator. Designed to showcase high-quality 3D models, animations, and creative projects using smooth interactions powered by Three.js and React. Built with performance and visual storytelling in mind.",
  },
  {
    title: "Vikas Portfolio",
    liveUrl: "https://vikaskoledev.vercel.app/",
    categories: ["Websites", "Portfolio"],
    description:
      "Personal portfolio for a freelancer, showcasing work, services, pricing, blog posts, and client reviews. The site is managed through a custom CMS and built with React, Tailwind CSS, Node.js, Express, Supabase, and PostgreSQL.",
  },
  {
    title: "Maharani Ice Cream Parlour",
    liveUrl: "https://maharani-ice-cream-parlour.vercel.app/",
    categories: ["E-commerce"],
    description:
      "A promotional business website designed to help a local ice cream brand establish a professional digital presence. It showcases products and the brand story, and encourages walk-in visits through an attractive, responsive interface.",
  },
  {
    title: "Halo Hair - Unisex Salon & Training Academy",
    liveUrl: "https://halo-hair.vercel.app/",
    categories: ["Websites"],
    description:
      "A premium salon and training academy website featuring hair styling, beauty treatments, makeup, skincare, and certified training programs. The responsive site uses a luxury visual style and highlights services, courses, testimonials, and booking calls to action.",
  },
  {
    title: "Blush Beauty Parlour",
    liveUrl: "https://blushbeautyparlour.vercel.app/",
    categories: ["Websites", "Apps"],
    description:
      "A salon website for beauty services, appointment scheduling, promotional packages, customer accounts, and administrative operations. Built with React, TypeScript, Tailwind CSS, and Supabase, with online payment integration and centralized salon management.",
  },
  {
    title: "SmileCares Dental Clinic",
    liveUrl: "https://smilecares-dental-clinic.vercel.app/",
    categories: ["Websites"],
    description:
      "A responsive website for a modern dental practice. Patients can explore dental services, learn about the doctors and treatments, and book appointments through a clear, trustworthy interface.",
  },
];
