import { FaWrench } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="border-t border-white/20 ">
      <div className="container">
        <div className="py-4 md:py-6 flex flex-col md:flex-row justify-between items-center max-md:text-center gap-2.5 md:gap-4 text-white">
          <p className=" text-sm">
            © {new Date().getFullYear()} The Mechanic Next Door Sosa. All rights
            reserved.
          </p>
          <p className=" text-sm flex items-center gap-1">
            Made with <FaWrench className="w-4 h-4 " /> for reliable service
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
