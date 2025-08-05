export default function Home() {
  return (
    <div>
      <header className="flex items-center gap-6 mb-6">
        <img
          src="Ann.jpg"
          alt="Profile"
          className="w-32 h-32 rounded-full border-4 border-gray-300 object-cover"
          width={180}
          height={180}
        />
        <div>
          <h1 className="text-3xl font-bold">NATKUNAM ANNSANKAVI</h1>
          <p className="text-xl text-blue-600">Front-end Developer</p>
        </div>
      </header>

      <section>
        <h2 className="text-xl font-semibold mb-2">Summary</h2>
        <p>
          Passionate Front-End Developer with hands-on experience in building responsive
          websites using HTML, CSS, JavaScript, and Bootstrap. Eager to grow in a team
          environment and contribute to real-world web development projects.
        </p>
      </section>
    </div>
  );
}
