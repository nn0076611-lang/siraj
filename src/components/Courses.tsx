import Image from "next/image";

export default function Courses() {
  const courses = [
    {
      title: "Frontend Development",
      desc: "Learn HTML, CSS, Tailwind, React",
      img: "/course1.jpg",
    },
    {
      title: "Backend Basics",
      desc: "Node.js, APIs, Databases",
      img: "/course2.jpg",
    },
  ];

  return (
    <div className="grid md:grid-cols-2 gap-6 p-6">
      {courses.map((course, index) => (
        <div
          key={index}
          className="bg-white rounded-xl shadow hover:shadow-lg transition"
        >
          <Image
            src={course.img}
            alt={course.title}
            width={500}
            height={300}
            className="rounded-t-xl object-cover"
          />

          <div className="p-4">
            <h2 className="text-xl font-semibold">{course.title}</h2>
            <p className="text-gray-600">{course.desc}</p>
          </div>
        </div>
      ))}
    </div>
  );
}