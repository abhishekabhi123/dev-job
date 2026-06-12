import Image from "next/image";
import Link from "next/link";

const NavBar = () => {
  return (
    <div className="w-full h-16 bg-white flex items-center justify-center sticky top-0 z-50">
      <div className="container mx-auto px-4 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Image
            src="https://www.shutterstock.com/image-vector/job-searching-icon-260nw-1224749530.jpg"
            alt="logo"
            width={100}
            height={100}
            className="w-10 h-10 object-contain"
          />
          <h1 className="text-2xl font-bold text-gray-800">Jobs Hunt</h1>
        </div>
        <div className="menu flex items-center gap-4 text-gray-800">
          <Link href="/">Home</Link>
          <Link href="/jobs">Jobs</Link>
          <Link href="/about">About</Link>
          <Link href="/contact">Contact</Link>
        </div>
        <div className="flex items-center gap-4">
          <Link href="/login" className="text-gray-800">
            Login
          </Link>
          <Link href="/register" className="text-gray-800">
            Register
          </Link>
        </div>
      </div>
    </div>
  );
};

export default NavBar;
