import { MdOutlineInventory } from "react-icons/md";
import AboutCard from "./aboutcard";
import { CiShoppingBasket } from "react-icons/ci";
import { GrShieldSecurity } from "react-icons/gr";
import { FaAccessibleIcon } from "react-icons/fa6";
import { CgFormatIndentIncrease } from "react-icons/cg";

const About = () => {
  return (
    <main className=" bg-gray-100 relative h-full  ">
      <section className="flex flex-col justify-center gap-3 px-5 py-7 ">
        <div className="flex flex-col justify-center items-center p-4 mb-2">
          <h1 className="text-blue-500 font-bold text-lg">Our Key Features</h1>
          <p className="text-sm text-gray-600">
            Everything you need to manage your inventory and order efficiently
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4">
          <AboutCard
            icon={<MdOutlineInventory size={20} />}
            name="Inventory Management"
            description="Add, update and track products in real-time "
          />

          <AboutCard
            icon={<CiShoppingBasket size={20} />}
            name="Order Management"
            description="Place and monitor orders with ease"
          />
          <AboutCard
            icon={<GrShieldSecurity size={20} />}
            name="Secure & Reliable"
            description="Your data is always protected"
          />
          <AboutCard
            icon={<FaAccessibleIcon size={20} />}
            name="Role-Based Access"
            description="Admin, wholesalers and customer roles"
          />

          <AboutCard
            icon={<CgFormatIndentIncrease size={20} />}
            name="Real-Time Stock Tracking"
            description="Avoid Stock mismatches with synchronized updated"
          />
        </div>
      </section>
    </main>
  );
};

export default About;
