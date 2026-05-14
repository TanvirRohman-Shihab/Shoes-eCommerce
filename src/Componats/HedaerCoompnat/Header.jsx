import Logo from "../../assets/icons.png";
import { NavLink } from "react-router";
import { FiHeart } from "react-icons/fi";
import { MdOutlineAddCard } from "react-icons/md";
import { FaRegUserCircle } from "react-icons/fa";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useRef, useState } from "react";
import { MdOutlineMenu } from "react-icons/md";
import { IoCloseOutline } from "react-icons/io5";
import { MdDelete } from "react-icons/md";

const Header = ({ cart, totalPrice, remove }) => {

  const [isOpen, setIsOpen] = useState(false);
  const logoref = useRef();
  const container = useRef();

  useGSAP(
    () => {
      const tl = gsap.timeline();

      tl.from(logoref.current, {
        y: -30,
        duration: 0.5,
        opacity: 0,
      })
        .from("#navlink", {
          y: -30,
          duration: 0.3,
          opacity: 0,
          stagger: 0.1,
        })
        .from(
          "#icon",
          {
            y: -30,
            duration: 0.3,
            opacity: 0,
            stagger: 0.1,
          },
          "-=0.2",
        );


      tl.from(".mobile-logo", { y: -30, opacity: 0 }, 0);
      tl.from(".mobile-toggle", { scale: 0, opacity: 0 }, 0.5);
    },
    { scope: container },
  );

  const Nav = [
    { title: "Home", Path: "/" },
    { title: "About", Path: "/About" },
    { title: "Shop", Path: "/Shop" },
    { title: "Contact", Path: "/Contact" },
  ];

  const tl2 = useRef();

  useGSAP(() => {
    tl2.current = gsap.timeline({ paused: true });
    tl2.current
      .to("#Menu", {
        right: 3,
        opacity: 1,
        duration: 0.3,
      })
      .from("#Navlink2", {
        x: 100,
        duration: 0.3,
        stagger: 0.1,
        opacity: 0,
      })
      .from("#icon1", {
        x: 100,
        duration: 0.3,
        stagger: 0.1,
        opacity: 0,
      });
  });

  const menubtn = () => {
    if (!isOpen) {
      tl2.current.play();
    } else {
      tl2.current.reverse();
    }
    setIsOpen(!isOpen);
  };
  const [showCart, setShowCart] = useState(false);
  return (
    <header
      className="fixed top-0 left-0 w-full z-50 bg-white "
      ref={container}
    >
      <div className=" py-2 hidden md:block text-gray-900 ">
        <div className="py-5 flex lg:container mx-auto lg:px-24 justify-between items-center">
          <img className="w-36" ref={logoref} id="Logo" src={Logo} alt="Logo" />
          <ul className=" flex gap-9 text-[18px] font-medium">
            {Nav.map((i) => (
              <NavLink
                className="active:text-[#22C55E] hover:text-red-500"
                key={i.title}
                id="navlink"
                to={i.Path}
              >
                {i.title}
              </NavLink>
            ))}
          </ul>
          <div className="flex items-center gap-5 text-2xl">
            <FiHeart
              id="icon"
              className="hover:text-red-500 cursor-pointer"
            />
            <div className="relative">
              <div
                onClick={() => setShowCart(!showCart)}
                className="relative cursor-pointer"
              >
                <MdOutlineAddCard id="icon" className="hover:text-red-500" />

                {/* Count */}
                {cart.length > 0 && (
                  <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full">
                    {cart.length}
                  </span>
                )}
              </div>

              {/* Dropdown */}
              {showCart && (
                <div className="absolute right-0 mt-3 w-72 bg-white shadow-2xl rounded-xl p-4 z-50">
                  {cart.length === 0 ? (
                    <p className="text-sm text-gray-500">Cart is empty</p>
                  ) : (
                    <>
                      <div className="space-y-3 max-h-60 overflow-y-auto flex flex-col items-end-between">
                        {cart.map((item, index) => (
                          <div
                            key={index}
                            className="flex items-center gap-3  pb-2"
                          >
                            <img
                              src={item.images}
                              className="w-12 h-12 object-cover rounded"
                            />
                            <div>
                              <p className="text-sm font-semibold">
                                {item.name}
                              </p>
                              <div className="flex justify-between">
                                <p className="text-xs text-red-500">
                                  ${item.price}
                                </p>
                                <p className="text-xs">Quantity: {item.quntity}</p>


                              </div>
                            </div>
                            <button
                              onClick={() => remove(item.id)}
                              className="text-lg"
                            >
                              <MdDelete class=" text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-md transition-colors" />
                            </button>
                          </div>

                        ))}
                      </div>

                      {/* Total */}
                      <div className="mt-4 border-t pt-3">
                        <p className="font-bold text-right">
                          Total: ${totalPrice}
                        </p>
                      </div>
                    </>
                  )}
                </div>
              )}
            </div>
            <div className="pl-4">
              <FaRegUserCircle
                className="hover:text-red-500 cursor-pointer"
                id="icon"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      <div className="md:hidden mt-3 relative z-[100]">
        <div className="flex items-center justify-between mx-auto w-10/12">
          <img className="mobile-logo" width={150} src={Logo} alt="Logo" />
          <div className="text-4xl mobile-toggle">
            <button onClick={menubtn}>
              {isOpen ? <IoCloseOutline /> : <MdOutlineMenu />}
            </button>
          </div>
        </div>
        <div
          id="Menu"
          className="absolute w-[94%] h-[580px] bg-[#F5F5F7] mx-2 rounded-2xl text-[10vw] px-10 pt-5 -right-full top-10 opacity-0  [&.right-3]:pointer-events-auto transition-all"
        >
          <ul className="flex flex-col gap-4 font-medium">
            {Nav.map((n) => (
              <NavLink
                className={({ isActive }) => (isActive ? `text-red-500` : ``)}
                key={n.title}
                to={n.Path}
              >
                {n.title}
              </NavLink>
            ))}
          </ul>
          <div className="flex mt-15 gap-5">
            <FiHeart id="icon1" />
            <div className="relative">
              <div
                onClick={() => setShowCart(!showCart)}
                className="relative cursor-pointer"
              >
                <MdOutlineAddCard id="icon1" className="text-red-500" />

                {/* Count */}
                {cart.length > 0 && (
                  <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full">
                    {cart.length}
                  </span>
                )}
              </div>

              {/* Dropdown */}
              {showCart && (
                <div className="absolute md:right-0 -right-45 mt-3 w-72 bg-white shadow-2xl rounded-xl p-4 z-50">
                  {cart.length === 0 ? (
                    <p className="text-sm text-gray-500">Cart is empty</p>
                  ) : (
                    <>
                      <div className="space-y-3 max-h-60 overflow-y-auto">
                        {cart.map((item, index) => (
                          <div
                            key={index}
                            className="flex items-center gap-3  pb-2"
                          >
                            <img
                              src={item.images}
                              className="w-12 h-12 object-cover rounded"
                            />
                            <div>
                              <p className="text-sm font-semibold">
                                {item.name}
                              </p>
                              <p className="text-xs text-red-500">
                                ${item.price}
                              </p>
                            </div>
                          </div>
                        ))}
                      </div>

                      {/* Total */}
                      <div className="mt-4 border-t pt-3">
                        <p className="font-bold text-right text-lg ">
                          Total: ${totalPrice}
                        </p>
                      </div>
                    </>
                  )}
                </div>
              )}
            </div>
            <div className="pl-4">
              <FaRegUserCircle id="icon1" />
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
