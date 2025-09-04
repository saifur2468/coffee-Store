import icon from "../assets/images/icons/1.png"
import { Link } from 'react-router-dom';
const Navbar = () => {
    return (
        <div>
            <div>
            <div class="flex justify-center items-center space-x-4 bg-[#6f4e37] py-6 shadow-lg ">
                <img src={icon} alt="Logo" class="w-12 h-12 rounded-full shadow-md" />
                    <h1 class="text-3xl font-bold text-white tracking-wide">
                        Espresso Emporium </h1>

    <Link to="Addcoffee" class="text-3xl font-bold text-white tracking-wide">Addcoffee</Link>
 <Link to="Updatedcoffee" class="text-3xl font-bold text-white tracking-wide">Updatedcofee</Link>

        </div>
            </div>
                </div>
    );
};

export default Navbar;