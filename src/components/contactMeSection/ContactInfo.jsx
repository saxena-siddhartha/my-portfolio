import { HiOutlineMail } from "react-icons/hi";
import { FiPhone } from "react-icons/fi";
import { IoLocationOutline } from "react-icons/io5";
import SingleInfo from "./SingleInfo";

const ContactInfo = () => {
  return (
    <div className="flex flex-col gap-4">
      <SingleInfo text="saxenasiddhartha08@gmail.com" Image={HiOutlineMail} />
      <SingleInfo text="+91 8384809357" Image={FiPhone} />
      <SingleInfo text="Bareilly, UttarPradesh,India" Image={IoLocationOutline} />
    </div>
  );
};

export default ContactInfo;
